const lightbox=document.querySelector('.pp-lightbox');
const lightboxImage=lightbox?.querySelector('img');
document.querySelectorAll('[data-lightbox-src]').forEach(button=>button.addEventListener('click',()=>{
  const image=button.querySelector('img');
  lightboxImage.src=button.dataset.lightboxSrc;
  lightboxImage.alt=image?.alt||'Resultado ampliado';
  lightbox.showModal();
  document.body.style.overflow='hidden';
}));
lightbox?.querySelector('.pp-lightbox-close')?.addEventListener('click',()=>lightbox.close());
lightbox?.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close()});
lightbox?.addEventListener('close',()=>{document.body.style.overflow='';lightboxImage.src=''});

// Translate original text nodes so inline emphasis, links and galleries stay intact.
const languageButton = document.querySelector('.pp-lang');
const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const localized = [];
function translation(key) {
  if (Object.hasOwn(procedureEnglish,key)) return procedureEnglish[key];
  const lower = key.charAt(0).toLowerCase() + key.slice(1);
  if (Object.hasOwn(procedureEnglish,lower)) return procedureEnglish[lower];
  const result = /^(Antes|Después), resultado (\d+) de (.+)$/.exec(key);
  if(result && procedureEnglish[result[3]]) return procedureEnglish[result[3]]+' · '+procedureEnglish[result[1]]+' · '+result[2];
}
while (textNodes.nextNode()) {
  const node = textNodes.currentNode;
  const original = node.data;
  const key = original.trim();
  if (translation(key)) {
    localized.push(en => { node.data = en ? original.replace(key, translation(key)) : original; });
  }
}
for (const attr of ['title','alt','aria-label']) {
  for (const el of document.querySelectorAll('['+attr+']')) {
    const original = el.getAttribute(attr);
    if (translation(original)) {
      localized.push(en => el.setAttribute(attr, en ? translation(original) : original));
    }
  }
}
const originalTitle = document.title;
function displayLanguage() {
  const english = localStorage.getItem('dm-lang') === 'en';
  document.documentElement.lang = english ? 'en' : 'es';
  localized.forEach(update => update(english));
  languageButton.textContent = english ? 'ES' : 'EN';
  languageButton.ariaLabel = english ? 'Español' : 'English';
  document.title = english ? document.querySelector('h1').textContent.trim() + ' | Dr. Daniel Medina' : originalTitle;
}
languageButton.addEventListener('click', () => {
  localStorage.setItem('dm-lang', document.documentElement.lang === 'en' ? 'es' : 'en');
  displayLanguage();
});
displayLanguage();
window.addEventListener('pageshow', displayLanguage);

function setupComparisons(track) {
  const pairs = track.children;
  if (pairs.length < 2) return;
  const controls = document.createElement('div');
  controls.className = 'pp-gallery-controls';
  controls.innerHTML = '<button type="button">←</button><output></output><button type="button">→</button>';
  const [previous, counter, next] = controls.children;
  track.before(controls);
  track.classList.add('enhanced');

  function updateLabels(english) {
    previous.ariaLabel = english ? 'Previous comparison' : 'Comparativa anterior';
    next.ariaLabel = english ? 'Next comparison' : 'Comparativa siguiente';
  }
  localized.push(updateLabels);
  updateLabels(document.documentElement.lang === 'en');

  function position() {
    const step = pairs[1].offsetLeft - pairs[0].offsetLeft;
    const last = Math.round((track.scrollWidth - track.clientWidth) / step);
    const index = Math.max(0, Math.min(last, Math.round(track.scrollLeft / step)));
    return {step, last, index};
  }
  function sync() {
    const {last, index} = position();
    controls.hidden = last === 0;
    const end = index + pairs.length - last;
    const range = end === index + 1 ? String(end) : (index + 1) + '–' + end;
    const label = range + ' / ' + pairs.length;
    if (counter.value !== label) counter.value = label;
  }
  function move(delta) {
    const {step, last, index} = position();
    const target = (index + delta + last + 1) % (last + 1);
    track.scrollTo({left: target * step});
  }
  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  track.addEventListener('scroll', sync, {passive:true});
  new ResizeObserver(sync).observe(track);
  sync();
}
document.querySelectorAll('.pp-results-grid').forEach(setupComparisons);

(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;
  const pending = new Set();
  function reveal(heading) {
    if (reduced.matches) return;
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) if (walker.currentNode.data.trim()) nodes.push(walker.currentNode);
    const words = [];
    const restore = [];
    for (const node of nodes) {
      const wrapper = document.createElement('span');
      for (const part of node.data.split(/(\s+)/)) {
        if (!part.trim()) { wrapper.append(part); continue; }
        const word = document.createElement('span');
        word.style.position = 'relative';
        word.textContent = part;
        wrapper.append(word);
        words.push(word);
      }
      node.replaceWith(wrapper);
      // The language switch retains references to the original text nodes.
      restore.push(() => wrapper.replaceWith(node));
    }
    const delay = Math.min(58, 490 / Math.max(1, words.length - 1));
    const animations = words.map((word, i) => word.animate(
      [{opacity:0,top:'.52em'}, {opacity:1,top:'0em'}],
      {duration:460,delay:i*delay,easing:'cubic-bezier(.22,.72,.22,1)',fill:'backwards'}
    ));
    function finish() {
      if (!pending.delete(finish)) return;
      restore.forEach(reset => reset());
    }
    pending.add(finish);
    Promise.allSettled(animations.map(animation=>animation.finished)).then(finish);
  }
  const reset = () => pending.forEach(finish => finish());
  document.addEventListener('click', event=>{
    if(event.target.closest('.lang,.pp-lang,#lang')) reset();
  },true);
  window.addEventListener('pagehide',reset);
  reduced.addEventListener('change',reset);
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      reveal(entry.target);
    }
  },{threshold:.08});
  function start(){
    document.querySelectorAll('h1,main h2').forEach(heading=>observer.observe(heading));
  }
  const loader = document.querySelector('.site-loader');
  if(loader && !loader.classList.contains('loaded')){
    const watch = new MutationObserver(()=>{
      if(loader.classList.contains('loaded')) { watch.disconnect(); start(); }
    });
    watch.observe(loader,{attributes:true,attributeFilter:['class']});
  } else start();
})();

const english=localStorage.getItem('dm-lang')==='en';
const items=[["Certificación", "Fellow Total Definer GrandMaster By Alfredo Hoyos", "Total Definer · Formación en liposucción de alta definición con el Dr. Alfredo Hoyos.", "assets/career-1.webp"], ["Medicina", "Formación médica", "Pontificia Universidad Javeriana · Bogotá", "assets/logo-javeriana.svg"], ["Especialización", "Especialista en Cirugía Plástica", "Fundación Universitaria de Ciencias de la Salud · Hospital de San José", "assets/logo-fucs-clean.png"], ["Entrenamiento", "Total Breast, HD2 Lipo & Contouring", "Total Definer Fellowship · Formación en cirugía mamaria y contorno corporal.", "assets/career-2.webp"], ["Conferencias", "Participación como conferencista", "Curso Internacional de Cirugía Plástica Estética · Barranquilla", "assets/career-3.webp"], ["SCCP", "Miembro de número", "Sociedad Colombiana de Cirugía Plástica, Estética y Reconstructiva.", "assets/career-4.webp"]],main=document.querySelector('main'),modal=document.querySelector('dialog'),dots=document.querySelector('#dots');
document.querySelector('#lang').onclick=()=>{
 localStorage.setItem('dm-lang',english?'es':'en');
 history.replaceState(null,'','#'+current);
 location.reload();
};
if(english){
 document.querySelector('#lang').textContent='ES';
 document.querySelector('h1').textContent='Training and experience';
 document.documentElement.lang='en';
 document.title='Training and experience · Dr. Daniel Medina';
 document.querySelector('#back').textContent='← Back';
 document.querySelector('dialog button').ariaLabel='Close';
 document.querySelectorAll('nav button').forEach((b,i)=>b.ariaLabel=i?'Next':'Previous');
 const labels=[["Certification", "Fellow Total Definer GrandMaster By Alfredo Hoyos", "Total Definer · Training in high-definition liposuction with Dr. Alfredo Hoyos."], ["Medicine", "Medical training", "Pontificia Universidad Javeriana · Bogotá"], ["Specialization", "Specialist in Plastic Surgery", "Fundación Universitaria de Ciencias de la Salud · Hospital de San José"], ["Training", "Total Breast, HD2 Lipo & Contouring", "Total Definer Fellowship · Training in breast surgery and body contouring."], ["Conferences", "Guest speaker", "International Course in Aesthetic Plastic Surgery · Barranquilla"], ["SCCP", "Full member", "Colombian Society of Plastic, Aesthetic and Reconstructive Surgery."]];
 labels.forEach((row,i)=>items[i]=[...row,items[i][3]]);
}
let current=0;
function go(n,scroll=true){
 current=(n+items.length)%items.length;
 [...main.children].forEach((a,i)=>{a.classList.toggle('on',i===current);dots.children[i].setAttribute('aria-current',i===current)});
 document.querySelector('#count').textContent='0'+(current+1)+'  /  0'+items.length;
 if(scroll&&innerWidth<=850)main.children[current].scrollIntoView({block:'start'});
}
items.forEach(([label,title,detail,src],i)=>{
 const a=document.createElement('article'),dot=document.createElement('button');
 a.innerHTML=`<button class="tab"><b>0${i+1}</b><span>${label}</span>＋</button><section><button class="photo ${src.includes('logo-')?'logo':''}"><img alt="${title}"></button><div class="copy"><small>0${i+1} · ${label}</small><h2>${title}</h2><p>${detail}</p><button class="zoom">${english?'Enlarge image':src.includes('logo-')?'Ampliar logo':i===0?'Ampliar certificado':'Ampliar foto'} ↗</button></div></section>`;
 main.append(a);dots.append(dot);dot.setAttribute('aria-label',label);
 a.style.setProperty('--pic','url('+src+')');a.querySelector('img').src=src;
 dot.onclick=a.firstChild.onclick=()=>go(i);
 a.querySelector('.zoom').onclick=a.querySelector('.photo').onclick=()=>{const img=modal.querySelector('img');img.src=src;img.alt=title;modal.showModal()};
});
modal.onclick=()=>modal.close();
document.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>go(current+(i?1:-1)));
document.onkeydown=e=>{if(!modal.open&&['ArrowRight','ArrowLeft'].includes(e.key))go(current+(e.key==='ArrowRight'?1:-1))};
let x,y;main.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};main.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>Math.max(50,Math.abs(y-e.changedTouches[0].clientY)))go(current+Math.sign(dx))};
const first=Number(location.hash.slice(1));
go(location.hash && Number.isInteger(first) && first>=0 && first<items.length?first:0,false);
if(location.hash && innerWidth<=850)requestAnimationFrame(()=>main.children[current].scrollIntoView({block:'nearest'}));

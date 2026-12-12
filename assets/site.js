const fontStyle=document.createElement('style');
fontStyle.textContent=`@font-face{font-family:Aguila;src:url('assets/aguila-regular.otf') format('opentype');font-weight:400;font-style:normal;font-display:swap}h1,h2,h3,.trust strong,.procedure-card>span,.quote,.accordion summary{font-family:Aguila,Georgia,'Times New Roman',serif}`;
document.head.appendChild(fontStyle);

const button=document.querySelector('.lang');
let language=localStorage.getItem('dm-lang')||'es';
const accessibilityLabels = {
  'Inicio':'Home', 'Navegación principal':'Main navigation', 'Cambiar idioma':'Change language',
  'Formación y experiencia':'Training and experience', 'Reseña anterior':'Previous review',
  'Siguiente reseña':'Next review', 'Cerrar':'Close',
  'Abrir Daniel Medina - Cirugía Plástica en Google Maps':'Open Daniel Medina – Plastic Surgery in Google Maps'
};
const labelled = [...document.querySelectorAll('[aria-label]')].map(el=>[el,el.ariaLabel]);
const whatsappLinks = [...document.querySelectorAll('a[href^="https://wa.me/"][href*="text="]')].map(el=>[el,el.href]);
const altLabels={
  'Dr. Daniel Medina, Cirugía Plástica':'Dr. Daniel Medina, Plastic Surgery',
  'Dr. Daniel Medina durante un procedimiento':'Dr. Daniel Medina during a procedure',
  'Dr. Daniel Medina en quirófano':'Dr. Daniel Medina in the operating room'
};
const photos=[...document.images].filter(img=>altLabels[img.alt]).map(img=>[img,img.alt]);
const spanishTitle=document.title;
function applyLanguage(){
  for(const [img,alt] of photos)img.alt=language==='es'?alt:altLabels[alt];
  if(button)button.ariaLabel=language==='es'?'Cambiar idioma':'Change language';
  document.title=language==='es'?spanishTitle:document.querySelector('#doctor')?
    'Dr. Daniel Medina | Plastic Surgery in Bogotá':'Other procedures | Dr. Daniel Medina';
  document.querySelectorAll('.footer-map iframe').forEach(frame=>{
    frame.title=language==='es'?'Ubicación de Daniel Medina - Cirugía Plástica':'Daniel Medina – Plastic Surgery location';
  });
  document.querySelectorAll('[data-review-dot]').forEach((dot,i)=>{
    dot.ariaLabel=(language==='es'?'Ir a la reseña ':'Go to review ')+(i+1);
  });
  for(const [el,label] of labelled){
    if(accessibilityLabels[label])el.ariaLabel=language==='en'?accessibilityLabels[label]:label;
  }
  for(const [el,href] of whatsappLinks){
    const url=new URL(href);
    const subject=url.searchParams.get('text').includes('procedimiento')?'a procedure':'a consultation';
    if(language==='en')url.searchParams.set('text',`Hello, I would like information about ${subject} with Dr. Daniel Medina.`);
    el.href=url.href;
  }
  document.documentElement.lang=language;
  document.querySelectorAll('[data-es]').forEach(el=>{el.textContent=el.dataset[language]});
  document.querySelectorAll('.review-more').forEach(updateReviewLabel);
  document.querySelectorAll('.review-google').forEach(icon=>{
    const label=language==='es'?'Publicado en Google':'Posted on Google';
    icon.setAttribute('aria-label',label);
    const tip=icon.querySelector('.review-google-tooltip');
    if(tip)tip.textContent=label;
  });
  button?.querySelectorAll('span').forEach((el,i)=>el.classList.toggle('active',(language==='es'&&i===0)||(language==='en'&&i===1)));
}
button?.addEventListener('click',()=>{language=language==='es'?'en':'es';localStorage.setItem('dm-lang',language);applyLanguage()});
applyLanguage();
window.addEventListener('pageshow',event=>{
  if(!event.persisted)return;
  language=localStorage.getItem('dm-lang')||'es';
  applyLanguage();
});

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const procedures={
  lipo:{
    kicker:{es:'Body definition',en:'Body definition'},
    title:{es:'Liposucción 360 de alta definición (HD) en Bogotá',en:'360 high-definition (HD) liposuction in Bogotá'},
    intro:{es:'Retira la grasa localizada y define el contorno natural de tu músculo, con un plan hecho para tu cuerpo por un cirujano plástico certificado.',en:'Remove localized fat and define your muscles’ natural contours with a plan designed for your body by a certified plastic surgeon.'},
    gallery:['lipo-hd-1.jpg','lipo-hd-2.jpg','lipo-hd-3.jpg','lipo-hd-4.jpg','lipo-hd-male-1.jpg','lipo-hd-male-2.jpg'],
    sections:[
      {title:{es:'¿Qué es la liposucción HD?',en:'What is HD liposuction?'},body:{es:'La liposucción HD es una cirugía en la que retiramos el exceso de grasa profunda y, en las zonas donde se marcan los músculos, definimos sus sombras naturales. Así logramos un cuerpo esculpido y atlético, acorde con tu actividad física.',en:'HD liposuction removes excess deep fat and defines the natural shadows in areas where muscles are visible, creating a sculpted, athletic contour suited to your level of physical activity.'}},
      {title:{es:'Tecnologías',en:'Technologies'},body:{es:'Combino tres tecnologías: VASER, que ablanda la grasa con ultrasonido; MicroAire, una cánula con vibración que facilita un trabajo suave y uniforme; y tecnología de retracción, que ayuda a que la piel se adapte al nuevo contorno.',en:'Three technologies are combined: VASER ultrasound, MicroAire power-assisted cannula and skin-retraction technology to help the skin adapt to the new contour.'}},
      {title:{es:'Candidatos',en:'Candidates'},body:{es:'No es un tratamiento para bajar de peso. Está pensada para personas cerca de su peso ideal que tienen grasa que no se va con dieta ni ejercicio y quieren un resultado atlético pero natural.',en:'This is not a weight-loss treatment. It is intended for people near their ideal weight who have localized fat that does not improve with diet or exercise and want an athletic yet natural result.'}}
    ]
  },
  ribs:{
    kicker:{es:'B-Waist',en:'B-Waist'},title:{es:'Remodelación costal',en:'Rib remodeling'},
    intro:{es:'Reduce tu cintura modificando la curva de tus costillas flotantes, sin retirarlas, con un plan de seguridad hecho por un cirujano plástico certificado.',en:'Reduce your waist by changing the curve of the floating ribs without removing them, under a safety plan designed by a certified plastic surgeon.'},
    sections:[
      {title:{es:'¿Qué es la remodelación costal?',en:'What is rib remodeling?'},body:{es:'La remodelación costal es una cirugía que reduce la medida de la cintura cambiando la curva de las últimas costillas, normalmente la 10, 11 y 12. No se retiran: se hace una fractura parcial y controlada de su capa externa para que se inclinen hacia adentro y sanen en esa nueva posición.',en:'Rib remodeling reduces waist circumference by changing the curve of the lower ribs, usually ribs 10, 11 and 12. They are not removed; a controlled partial fracture allows them to incline inward and heal in a new position.'}},
      {title:{es:'Técnica B-Waist',en:'B-Waist technique'},body:{es:'Se realiza por punciones o incisiones muy pequeñas en la espalda. Se utiliza un piezótomo, un instrumento ultrasónico que corta el hueso con precisión y protege los tejidos blandos, y ecografía en tiempo real para visualizar la costilla y la pleura.',en:'It is performed through punctures or very small back incisions using a piezotome and real-time ultrasound to visualize the rib and pleura.'}},
      {title:{es:'Recuperación',en:'Recovery'},body:{es:'Después de la cirugía usas un corsé durante varios meses para guiar las costillas mientras sanan en su nueva forma. No es un tratamiento para bajar de peso.',en:'After surgery, a corset is worn for several months to guide the ribs as they heal in their new position. This is not a weight-loss treatment.'}}
    ]
  },
  mom:{
    kicker:{es:'Athletic Mom',en:'Athletic Mom'},title:{es:'Mommy makeover',en:'Mommy makeover'},
    intro:{es:'Recupera tu abdomen firme y la posición de tus mamas después de la maternidad, con una técnica especial pensada para recuperar las características atléticas que tenías antes del embarazo.',en:'Restore abdominal firmness and breast position after motherhood with a technique designed to recover the athletic characteristics you had before pregnancy.'},
    gallery:['mommy-1.jpg','mommy-2.jpg','mommy-3.jpg'],
    sections:[
      {title:{es:'¿Qué es Athletic Mom?',en:'What is Athletic Mom?'},body:{es:'El Mommy Makeover es una combinación de cirugías, en un solo tiempo quirúrgico, que corrige los cambios que dejan el embarazo y la lactancia: piel sobrante y flacidez en el abdomen, diástasis, grasa localizada y pérdida de volumen o caída de las mamas.',en:'A Mommy Makeover combines surgeries in a single operative session to address changes from pregnancy and breastfeeding, including excess abdominal skin, diastasis, localized fat and breast volume loss or sagging.'}},
      {title:{es:'Abdomen',en:'Abdomen'},body:{es:'Con la técnica Athletic Mom buscamos un abdomen atlético. Unimos los músculos separados, retiramos la piel sobrante con la técnica que necesite tu abdomen y combinamos la cirugía con liposucción HD para marcar las sombras naturales del abdomen y la cintura.',en:'Athletic Mom seeks an athletic abdomen by repairing separated muscles, removing excess skin with the appropriate technique and combining surgery with HD liposuction to define natural abdominal and waist contours.'}},
      {title:{es:'Mamas',en:'Breasts'},body:{es:'En las mamas, según tu caso, se hace aumento con implantes, levantamiento o ambos. El plan se diseña contigo en la valoración. No es un tratamiento para bajar de peso.',en:'Depending on your case, breast surgery may include implants, a lift or both. The plan is designed with you during consultation. This is not a weight-loss treatment.'}}
    ]
  }
};

const modal=document.querySelector('#procedure-modal');
const procedureDetailAliases={
  'Mamoplastia de aumento':'Aumento mamario',
  'Pexia mamaria con o sin implantes':'Levantamiento mamario',
  'Resección de ginecomastia masculina':'Ginecomastia',
  'Cirugía de párpados (blefaroplastia)':'Blefaroplastia',
  'Toxina botulínica (Botox)':'Toxina botulínica',
  'Bioestimuladores de colágeno':'Bioestimulación de colágeno',
  'Plasma rico en plaquetas (PRP)':'Plasma rico en plaquetas'
};
function escapeProcedureText(value=''){
  return value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function cleanProcedureText(value=''){
  return value.replace(/^\s*\d+\.\s*/,'').replace(/^(Título en la página|Intro en la página|Texto corto|Texto|Frase):\s*/i,'').replace(/^\[|\]$/g,'').trim();
}
function formatProcedureEmphasis(value=''){
  const text=cleanProcedureText(value);
  const colon=text.indexOf(':');
  const label=colon>0?text.slice(0,colon).trim():'';
  const approvedLabel=/^(VASER|MicroAire|Tecnología de retracción|Duración(?: de la cirugía)?|Tipo de anestesia|Anestesia|Hospitalización|Regreso al trabajo|Regreso al ejercicio|Uso de faja|Resultado final(?: visible)?|Cirugía primaria|Cirugía secundaria|Valoración virtual|Plan y fechas|Exámenes y valoración presencial|Cirugía y controles|Regreso a casa|Tiempo de estadía|Vuelo de regreso|Acompañante|Alojamiento y traslados|Idioma|Pagos|Zonas tratadas)$/i.test(label);
  if(approvedLabel){
    return `<strong class="procedure-key-label">${escapeProcedureText(text.slice(0,colon+1))}</strong> ${escapeProcedureText(text.slice(colon+1).trim())}`;
  }
  return escapeProcedureText(text);
}
function approvedDetailGroups(key,data){
  if(language!=='es')return null;
  const sourceKey=key.startsWith('secondary-')?(procedureDetailAliases[data.title.es]||data.title.es):key;
  const source=window.approvedProcedureDetails?.[sourceKey];
  if(!source?.length)return null;
  if(source.length>1)return source;
  const groups=[];let current={title:'Información general',blocks:[]};
  source[0].blocks.forEach(block=>{
    if(block.type==='subhead'){
      if(current.blocks.length)groups.push(current);
      current={title:block.text,blocks:[]};
    }else current.blocks.push(block);
  });
  if(current.blocks.length)groups.push(current);
  return groups;
}
function renderApprovedDetails(groups){
  return groups.map((group,index)=>{
    const isFaq=/preguntas frecuentes/i.test(cleanProcedureText(group.title));
    const isDataGroup=/datos (clave|rápidos)/i.test(cleanProcedureText(group.title));
    const visibleBlocks=group.blocks.filter(block=>block.type!=='p'||!(/^(Para la web|Dato$)/i.test(block.text)));
    const blocks=visibleBlocks.map((block,blockIndex)=>{
      if(block.type==='subhead')return `<h4>${escapeProcedureText(cleanProcedureText(block.text))}</h4>`;
      if(block.type==='list')return `<ul>${block.items.filter(item=>!/^Para la web/i.test(item)).map(item=>`<li>${formatProcedureEmphasis(item)}</li>`).join('')}</ul>`;
      const text=cleanProcedureText(block.text);
      if(isDataGroup&&block.type==='p'&&blockIndex%2===0)return `<h4 class="procedure-data-label">${escapeProcedureText(text)}</h4>`;
      if(isFaq&&text.includes('?')){
        const questionEnd=text.indexOf('?')+1;
        return `<p class="procedure-faq-item"><strong>${escapeProcedureText(text.slice(0,questionEnd))}</strong><span>${escapeProcedureText(text.slice(questionEnd).trim())}</span></p>`;
      }
      return `<p>${formatProcedureEmphasis(text)}</p>`;
    }).join('');
    if(!blocks)return '';
    return `<details class="procedure-detail-group"${index===0?' open':''}><summary>${escapeProcedureText(cleanProcedureText(group.title))}</summary><div class="procedure-detail-content">${blocks}</div></details>`;
  }).join('');
}
function openProcedure(key){
  const data=procedures[key]; if(!modal||!data)return;
  modal.querySelector('.modal-kicker').textContent=data.kicker[language];
  modal.querySelector('.modal-title').textContent=data.title[language];
  modal.querySelector('.modal-intro').textContent=data.intro[language];
  const approvedGroups=approvedDetailGroups(key,data);
  modal.querySelector('.modal-detail').innerHTML=approvedGroups?renderApprovedDetails(approvedGroups):data.sections.map(s=>`<section><strong>${s.title[language]}</strong><p>${s.body[language]}</p></section>`).join('');
  const gallery=modal.querySelector('.modal-gallery');
  if(data.gallery?.length){
    gallery.classList.add('has-results');
    gallery.innerHTML=data.gallery.flatMap((file,index)=>{
      const base=file.replace(/\.jpg$/,'');
      return ['before','after'].map(stage=>{
        const label=language==='es'?(stage==='before'?'Antes':'Después'):(stage==='before'?'Before':'After');
        const action=language==='es'?(stage==='before'?'Ver después':'Ver antes'):(stage==='before'?'See after':'See before');
        const direction=stage==='before'?'next':'prev';
        return `<figure class="result-photo result-photo-${stage}"><div class="result-photo-crop"><img src="assets/results/${base}-${stage}.webp" alt="${label}, resultado ${index+1}" loading="lazy"><span>${label}</span><button class="result-toggle" type="button" data-result-direction="${direction}">${stage==='before'?'→':'←'} ${action}</button></div></figure>`;
      });
    }).join('');
  }else{
    gallery.classList.remove('has-results');
    gallery.innerHTML='<figure class="modal-main-image"><img src="assets/doctor-surgery.jpg" alt="Dr. Daniel Medina en quirófano"><figcaption>Imágenes de consultorio y quirófano</figcaption></figure><figure><img src="assets/doctor-portrait.jpg" alt="Dr. Daniel Medina"><figcaption>Valoración y planeación</figcaption></figure>';
  }
  modal.showModal(); document.body.style.overflow='hidden';
}
document.querySelectorAll('[data-procedure]').forEach(card=>card.addEventListener('click',()=>openProcedure(card.dataset.procedure)));
modal?.querySelector('.modal-close')?.addEventListener('click',()=>modal.close());
modal?.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal?.addEventListener('close',()=>{document.body.style.overflow=''});
modal?.querySelector('.modal-copy .button')?.addEventListener('click',()=>modal.close());
modal?.querySelector('.modal-gallery')?.addEventListener('click',event=>{
  const button=event.target.closest('[data-result-direction]');
  if(!button)return;
  const current=button.closest('.result-photo');
  const target=button.dataset.resultDirection==='next'?current?.nextElementSibling:current?.previousElementSibling;
  target?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'});
});

const next=document.querySelector('.review-next'),prev=document.querySelector('.review-prev');

function updateReviewLabel(button){
  const expanded=button.getAttribute('aria-expanded')==='true';
  button.textContent=language==='es'?(expanded?'Ver menos':'Ver más'):(expanded?'Read less':'Read more');
}

// Keep long reviews compact while preserving their complete original text.
document.querySelectorAll('.review-slide>p').forEach(text=>{
  if(Math.max(text.textContent.trim().length,text.dataset.es?.length||0,text.dataset.en?.length||0)<190)return;
  text.classList.add('review-collapsible');
  const more=document.createElement('button');
  more.type='button';
  more.className='review-more';
  updateReviewLabel(more);
  more.setAttribute('aria-expanded','false');
  more.addEventListener('click',()=>{
    const expanded=text.classList.toggle('expanded');
    more.setAttribute('aria-expanded',String(expanded));
    updateReviewLabel(more);
  });
  text.insertAdjacentElement('afterend',more);
});

// Keep the loader brief and remove it entirely after the first reveal.
window.addEventListener('load',()=>setTimeout(()=>{
  const loader=document.querySelector('.site-loader');
  loader?.classList.add('loaded');
  setTimeout(()=>loader?.remove(),650);
},520));

// Portfolio-inspired localized glow, kept subtle for the medical brand.
document.querySelectorAll('.procedure-card,.category-panel,.trust-item').forEach(card=>{
  card.classList.add('glow-card');
  card.addEventListener('pointermove',event=>{
    const rect=card.getBoundingClientRect();
    card.style.setProperty('--mx',`${event.clientX-rect.left}px`);
    card.style.setProperty('--my',`${event.clientY-rect.top}px`);
  });
});

// Approved summaries from the client's content document.
const approvedSecondary={
  'Abdominoplastia':{es:['¿Qué es la abdominoplastia?','La abdominoplastia trata el exceso de piel y algunas alteraciones de la pared abdominal para mejorar el contorno del abdomen.'],en:['What is abdominoplasty?','Abdominoplasty treats excess skin and certain changes in the abdominal wall to improve abdominal contour.']},
  'Cirugía de lipedema':{es:['¿En qué consiste la cirugía para el lipedema?','El lipedema es una enfermedad crónica en la que se acumula grasa de forma desproporcionada, a menudo con dolor, sensibilidad y tendencia a los morados.'],en:['What does lipedema surgery involve?','Lipedema is a chronic condition involving disproportionate fat accumulation, often with pain, sensitivity and a tendency to bruise.']},
  'Aumento de glúteos':{es:['¿En qué consiste el aumento de glúteos?','El aumento de glúteos reúne procedimientos que modifican el volumen o la forma de los glúteos, respetando las proporciones de tu cuerpo y tu anatomía.'],en:['What does gluteal augmentation involve?','Gluteal augmentation includes procedures that modify gluteal volume or shape while respecting your anatomy and body proportions.']},
  'Mamoplastia de aumento':{es:['Proporción, volumen y naturalidad en equilibrio.','La mamoplastia de aumento busca modificar el tamaño y la forma de los senos mediante técnicas seleccionadas según la anatomía y los objetivos de cada paciente.'],en:['Balanced proportion, volume and naturalness.','Breast augmentation modifies breast size and shape using techniques selected according to each patient’s anatomy and goals.']},
  'Pexia mamaria con o sin implantes':{es:['Recuperar la posición y armonía del busto.','La pexia mamaria es una cirugía destinada a elevar y remodelar los senos cuando existe caída o pérdida de firmeza.'],en:['Restoring breast position and harmony.','A breast lift elevates and reshapes the breasts when sagging or loss of firmness is present.']},
  'Reducción mamaria':{es:['Menos volumen, una proporción más cómoda para ti.','La reducción mamaria permite disminuir el tamaño de los senos mediante la extracción de tejido mamario, grasa y piel, cuando corresponde.'],en:['Less volume and a more comfortable proportion.','Breast reduction decreases breast size by removing breast tissue, fat and skin when appropriate.']},
  'Explantación mamaria':{es:['Una decisión personal que merece orientación y confianza.','La explantación mamaria consiste en retirar implantes de seno por razones médicas, personales o estéticas.'],en:['A personal decision that deserves guidance and trust.','Breast explant surgery removes breast implants for medical, personal or aesthetic reasons.']},
  'Resección de ginecomastia masculina':{es:['Un contorno pectoral acorde con tu anatomía.','La ginecomastia se caracteriza por el aumento del tejido glandular mamario masculino. Cuando está indicado, puede tratarse mediante cirugía.'],en:['A chest contour suited to your anatomy.','Gynecomastia involves enlarged male breast gland tissue and may be treated surgically when indicated.']},
  'Cirugía de párpados (blefaroplastia)':{es:['Una mirada más descansada, respetando tu expresión.','La blefaroplastia permite tratar el exceso de piel y, cuando corresponde, las bolsas grasas de los párpados.'],en:['A more rested look while preserving your expression.','Blepharoplasty treats excess eyelid skin and, when appropriate, eyelid fat pads.']},
  'Liposucción de papada':{es:['Definición del perfil desde la armonía facial.','La liposucción submentoniana busca reducir determinados depósitos de grasa ubicados debajo del mentón para mejorar el contorno de esa región.'],en:['Profile definition through facial harmony.','Submental liposuction reduces selected fat deposits beneath the chin to improve the contour of that area.']},
  'Lifting facial':{es:['Rejuvenecer sin perder tu expresión.','El lifting facial trata determinados signos de envejecimiento mediante el reposicionamiento de tejidos y la corrección del exceso de piel.'],en:['Rejuvenation without losing your expression.','A facelift addresses selected signs of aging by repositioning tissues and correcting excess skin.']},
  'Otoplastia':{es:['Armonía en los detalles de tu perfil.','La otoplastia permite modificar la forma, posición o proyección de las orejas cuando existe una indicación estética o reconstructiva.'],en:['Harmony in the details of your profile.','Otoplasty modifies ear shape, position or projection when there is an aesthetic or reconstructive indication.']},
  'Bichectomía':{es:['La definición facial comienza con una buena indicación.','La bichectomía permite retirar parte de las bolsas adiposas bucales, también llamadas bolsas de Bichat, en pacientes seleccionados.'],en:['Facial definition begins with proper indication.','Buccal fat removal partially removes the Bichat fat pads in selected patients.']},
  'Toxina botulínica (Botox)':{es:['Suavizar las líneas, conservar tu expresión.','La toxina botulínica permite relajar temporalmente determinados músculos responsables de las arrugas de expresión.'],en:['Soften lines while preserving your expression.','Botulinum toxin temporarily relaxes selected muscles responsible for expression lines.']},
  'Ácido hialurónico':{es:['Armonía facial en cada proporción.','Los rellenos de ácido hialurónico se utilizan en indicaciones seleccionadas para restaurar volumen, modificar contornos o mejorar determinadas líneas faciales.'],en:['Facial harmony in every proportion.','Hyaluronic acid fillers are used in selected indications to restore volume, modify contours or improve certain facial lines.']},
  'Bioestimuladores de colágeno':{es:['Un enfoque gradual para la calidad de la piel.','Los bioestimuladores se utilizan en determinadas indicaciones estéticas para favorecer respuestas del tejido relacionadas con la producción de colágeno.'],en:['A gradual approach to skin quality.','Biostimulators are used in selected aesthetic indications to promote tissue responses related to collagen production.']},
  'Plasma rico en plaquetas (PRP)':{es:['Un tratamiento que utiliza componentes de tu propia sangre.','El plasma rico en plaquetas es un preparado obtenido de la sangre del paciente que concentra plaquetas y otros componentes utilizados en determinados protocolos médicos y estéticos.'],en:['A treatment using components from your own blood.','Platelet-rich plasma is prepared from the patient’s blood and concentrates platelets and other components used in selected medical and aesthetic protocols.']},
  'Skinboosters e hidratación profunda':{es:['Hidratación y calidad de la piel desde un enfoque personalizado.','Los skinboosters comprenden diferentes formulaciones y técnicas destinadas a mejorar determinadas características de hidratación y apariencia cutánea.'],en:['Personalized hydration and skin quality.','Skinboosters include different formulations and techniques intended to improve selected aspects of skin hydration and appearance.']},
  'Tratamientos para mejorar la calidad y textura de la piel':{es:['El cuidado de la piel comienza por comprender sus necesidades.','La apariencia cutánea puede verse influida por el envejecimiento, la exposición solar, el acné, la hidratación y otras condiciones individuales.'],en:['Skin care begins with understanding its needs.','Skin appearance may be influenced by aging, sun exposure, acne, hydration and other individual conditions.']}
};
const secondaryGalleries={
  'Pexia mamaria con o sin implantes':['pexia-1.jpg','pexia-2.jpg','pexia-3.jpg'],
  'Bichectomía':['bichectomia-1.jpg']
};
document.querySelectorAll('.procedure-links li').forEach((item,index)=>{
  if(item.querySelector('a')) return;
  const slug=`secondary-${index}`;
  const category=item.closest('.category-panel')?.querySelector('h2')?.textContent||'';
  const title=item.textContent.trim();
  const approved=approvedSecondary[title];
  if(!approved)return;
  procedures[slug]={
    kicker:{es:category,en:category},title:{es:title,en:title},
    intro:{es:approved.es[0],en:approved.en[0]},
    gallery:secondaryGalleries[title]||[],
    sections:[
      {title:{es:category,en:category},body:{es:approved.es[1],en:approved.en[1]}}
    ]
  };
  item.dataset.procedure=slug; item.tabIndex=0; item.setAttribute('role','button');
  item.setAttribute('aria-label',`${title}: abrir información`);
  item.addEventListener('click',()=>openProcedure(slug));
  item.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProcedure(slug)}});
});

document.querySelectorAll('[data-gallery-index]').forEach(trigger=>{
  trigger.addEventListener('click',()=>location.assign('trayectoria.html#'+trigger.dataset.galleryIndex));
});

// Reviews use a true horizontal carousel: arrows, autoplay and touch scrolling.
const reviewTrack=document.querySelector('.review-track');
const reviewSlides=[...document.querySelectorAll('.review-slide')];
const reviewDots=document.querySelector('.review-dots');
let reviewIndex=0,reviewTimer;
if(reviewDots){
  reviewDots.innerHTML=reviewSlides.map((_,index)=>`<button type="button" aria-label="${language==="es"?"Ir a la reseña":"Go to review"} ${index+1}" data-review-dot="${index}"></button>`).join('');
}
function setReviewState(index,scroll=true){
  if(!reviewSlides.length)return;
  reviewIndex=(index+reviewSlides.length)%reviewSlides.length;
  reviewSlides.forEach((slide,i)=>slide.classList.toggle('active',i===reviewIndex));
  reviewDots?.querySelectorAll('button').forEach((dot,i)=>dot.classList.toggle('active',i===reviewIndex));
  if(scroll)reviewTrack?.scrollTo({left:reviewSlides[reviewIndex].offsetLeft-reviewTrack.offsetLeft,behavior:'smooth'});
}
function startReviewTimer(){clearInterval(reviewTimer);if(reviewSlides.length>1)reviewTimer=setInterval(()=>setReviewState(reviewIndex+1),5200)}
function manualReview(step){setReviewState(reviewIndex+step);startReviewTimer()}
next?.addEventListener('click',()=>manualReview(1));prev?.addEventListener('click',()=>manualReview(-1));
reviewDots?.addEventListener('click',event=>{const dot=event.target.closest('[data-review-dot]');if(dot){setReviewState(Number(dot.dataset.reviewDot));startReviewTimer()}});
let reviewScrollFrame;
reviewTrack?.addEventListener('scroll',()=>{cancelAnimationFrame(reviewScrollFrame);reviewScrollFrame=requestAnimationFrame(()=>{const center=reviewTrack.scrollLeft+reviewTrack.clientWidth/2;let nearest=0;reviewSlides.forEach((slide,index)=>{if(Math.abs(slide.offsetLeft+slide.offsetWidth/2-center)<Math.abs(reviewSlides[nearest].offsetLeft+reviewSlides[nearest].offsetWidth/2-center))nearest=index});setReviewState(nearest,false)})},{passive:true});
reviewTrack?.addEventListener('mouseenter',()=>clearInterval(reviewTimer));
reviewTrack?.addEventListener('mouseleave',startReviewTimer);
setReviewState(0,false);startReviewTimer();

// FAQ behaves as a true accordion; mobile starts fully collapsed for scanning.
const faqItems=[...document.querySelectorAll('.accordion details')];
if(matchMedia('(max-width: 600px)').matches)faqItems.forEach(item=>item.open=false);
faqItems.forEach(item=>item.addEventListener('toggle',()=>{
  if(!item.open)return;
  faqItems.forEach(other=>{if(other!==item)other.open=false});
}));

// Official contact destinations supplied by the client.
document.querySelectorAll('.whatsapp-float').forEach(link=>link.href='https://wa.me/573171398481?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20una%20valoraci%C3%B3n%20con%20el%20Dr.%20Daniel%20Medina');

// The contact form does not store medical or personal data on the website.
// It prepares a WhatsApp message so the visitor chooses whether to send it.
document.querySelector('#contact-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const lines=language==='es'?
    [
      'Hola, quiero solicitar información con el Dr. Daniel Medina.',
      `Nombre: ${form.get('name')}`,
      `Correo: ${form.get('email')}`,
      `WhatsApp: ${form.get('phone')}`,
      `Procedimiento de interés: ${form.get('procedure')}`,
      `Consulta: ${form.get('message')}`
    ]:
    [
      'Hello, I would like to request information from Dr. Daniel Medina.',
      `Name: ${form.get('name')}`,
      `Email: ${form.get('email')}`,
      `WhatsApp: ${form.get('phone')}`,
      `Procedure of interest: ${form.get('procedure')}`,
      `Question: ${form.get('message')}`
    ];
  window.open(`https://wa.me/573171398481?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener');
});

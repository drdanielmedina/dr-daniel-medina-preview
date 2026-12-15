import { readFile, writeFile } from 'node:fs/promises';
import vm from 'node:vm';

const dist=new URL('../dist/',import.meta.url);
const source=await readFile(new URL('assets/procedure-details.js',dist),'utf8');
const context={window:{}};
vm.createContext(context);
vm.runInContext(source,context);
const details=context.window.approvedProcedureDetails;
const base='https://www.drdanielmedina.com/';

const configs=[
  {
    key:'lipo',slug:'liposuccion-alta-definicion-bogota',
    eyebrow:'LIPOSUCCIÓN HD · CONTORNO CORPORAL · BOGOTÁ',
    title:'Liposucción de alta definición en Bogotá',
    accent:'Definición que parte de tu anatomía.',
    seoTitle:'Lipo en Bogotá · Liposucción HD',
    description:'¿Estás considerando una lipo en Bogotá? Conoce la liposucción de alta definición con el Dr. Daniel Medina, sus riesgos, la recuperación y los resultados.',
    intro:'Esculpimos el contorno para revelar la definición natural de tu musculatura.',
    hero:'assets/doctor-surgery.jpg',gallery:['lipo-hd-1','lipo-hd-2']
  },
  {
    key:'ribs',slug:'remodelacion-costal-bogota',
    eyebrow:'B-WAIST · REMODELACIÓN COSTAL · BOGOTÁ',
    title:'Remodelación costal en Bogotá',
    accent:'La armonía de la cintura comienza con una evaluación de su estructura.',
    description:'Remodelación costal B-Waist con valoración individual, planeación médica y seguimiento en Bogotá.',
    intro:'La remodelación costal busca modificar el contorno de la cintura actuando sobre las costillas inferiores.',
    hero:'assets/doctor-surgery-side.jpg',gallery:['costal-1','costal-2','costal-3','costal-4']
  },
  {
    key:'mom',slug:'mommy-makeover-bogota',
    eyebrow:'ATHLETIC MOM · CIRUGÍA POST EMBARAZO · BOGOTÁ',
    title:'Mommy makeover en Bogotá',
    accent:'Athletic Mom: un plan diseñado para ti.',
    description:'Mommy makeover Athletic Mom para tratar abdomen y mamas después del embarazo con un plan quirúrgico individualizado.',
    intro:'Recupera tu abdomen firme y la posición de tus mamas después de la maternidad, con una técnica especial pensada para recuperar las características atléticas que tenías antes del embarazo.',
    hero:'assets/doctor-or-20.jpg',gallery:['mommy-1','mommy-2','mommy-3']
  }
];

const secondarySpecs=[
  ['Abdominoplastia','abdominoplastia-bogota','Abdominoplastia','CIRUGÍA CORPORAL · BOGOTÁ',[]],
  ['Aumento de glúteos','aumento-gluteos-bogota','Aumento de glúteos','CIRUGÍA CORPORAL · BOGOTÁ',[]],
  ['Cirugía de lipedema','cirugia-lipedema-bogota','Cirugía de lipedema','CIRUGÍA CORPORAL · BOGOTÁ',['lipedema-1','lipedema-2','lipedema-3']],
  ['Mamoplastia de aumento con implantes','mamoplastia-aumento-bogota','Mamoplastia de aumento','CIRUGÍA MAMARIA · BOGOTÁ',[]],
  ['Pexia mamaria con o sin implantes','pexia-mamaria-bogota','Pexia mamaria con o sin implantes','CIRUGÍA MAMARIA · BOGOTÁ',['pexia-1']],
  ['Reducción mamaria','reduccion-mamaria-bogota','Reducción mamaria','CIRUGÍA MAMARIA · BOGOTÁ',[]],
  ['Explantación mamaria','explantacion-mamaria-bogota','Explantación mamaria','CIRUGÍA MAMARIA · BOGOTÁ',[]],
  ['Ginecomastia','ginecomastia-bogota','Resección de ginecomastia masculina','CIRUGÍA MAMARIA · BOGOTÁ',[]],
  ['Blefaroplastia','blefaroplastia-bogota','Cirugía de párpados (blefaroplastia)','CIRUGÍA FACIAL · BOGOTÁ',['blefaroplastia-1']],
  ['Liposucción de papada','liposuccion-papada-bogota','Liposucción de papada','CIRUGÍA FACIAL · BOGOTÁ',['papada-1','papada-2']],
  ['Lifting facial','lifting-facial-bogota','Lifting facial','CIRUGÍA FACIAL · BOGOTÁ',[]],
  ['Otoplastia','otoplastia-bogota','Otoplastia','CIRUGÍA FACIAL · BOGOTÁ',[]],
  ['Bichectomía','bichectomia-bogota','Bichectomía','CIRUGÍA FACIAL · BOGOTÁ',['bichectomia-1']],
  ['Toxina botulínica','toxina-botulinica-bogota','Toxina botulínica (Botox)','MEDICINA ESTÉTICA · BOGOTÁ',[]],
  ['Ácido hialurónico','acido-hialuronico-bogota','Ácido hialurónico','MEDICINA ESTÉTICA · BOGOTÁ',[]],
  ['Bioestimulación de colágeno','bioestimuladores-colageno-bogota','Bioestimuladores de colágeno','MEDICINA ESTÉTICA · BOGOTÁ',[]],
  ['Plasma rico en plaquetas','plasma-rico-plaquetas-bogota','Plasma rico en plaquetas (PRP)','MEDICINA ESTÉTICA · BOGOTÁ',[]],
  ['Skinboosters e hidratación profunda','skinboosters-hidratacion-bogota','Skinboosters e hidratación profunda','MEDICINA ESTÉTICA · BOGOTÁ',[]],
  ['Tratamientos para mejorar la calidad y textura de la piel','calidad-textura-piel-bogota','Tratamientos para mejorar la calidad y textura de la piel','MEDICINA ESTÉTICA · BOGOTÁ',[]]
];

const secondaryAccents={
  'Abdominoplastia':'Cuando el cambio que buscas va más allá de la grasa localizada.',
  'Aumento de glúteos':'Volumen y proporción en armonía con tu cuerpo.',
  'Cirugía de lipedema':'Comprender lo que ocurre en tu cuerpo es el primer paso.',
  'Mamoplastia de aumento con implantes':'Proporción, volumen y naturalidad en equilibrio.',
  'Pexia mamaria con o sin implantes':'Recuperar la posición y la armonía del busto.',
  'Reducción mamaria':'Menos volumen, mayor comodidad y una proporción más armónica.',
  'Explantación mamaria':'Una decisión personal que merece orientación y confianza.',
  'Ginecomastia':'Un contorno pectoral acorde con tu anatomía.',
  'Blefaroplastia':'Una mirada más descansada, sin perder tu expresión.',
  'Liposucción de papada':'Mayor definición del perfil desde la armonía facial.',
  'Lifting facial':'Rejuvenecer sin perder tu expresión.',
  'Otoplastia':'Armonía y proporción en los detalles de tu perfil.',
  'Bichectomía':'La definición facial comienza con una buena indicación.',
  'Toxina botulínica':'Suavizar las líneas, conservar tu expresión.',
  'Ácido hialurónico':'Armonía facial a partir de tus propias proporciones.',
  'Bioestimulación de colágeno':'Un enfoque gradual para la calidad de la piel.',
  'Plasma rico en plaquetas':'Tu propio plasma como parte de un tratamiento personalizado.',
  'Skinboosters e hidratación profunda':'Hidratación y calidad de la piel desde un enfoque personalizado.',
  'Tratamientos para mejorar la calidad y textura de la piel':'El cuidado de la piel comienza por comprender sus necesidades.'
};

const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const clean=value=>String(value??'')
  .replace(/^\s*\d+\.\s*/,'')
  .replace(/^(H1|Título en la página|Intro en la página|Texto corto|Texto|Frase):\s*/i,'')
  .replace(/^\[|\]$/g,'').trim();
const skip=value=>/^(PORTADA|Para la web|Dato|EL PROCEDIMIENTO|EL TRATAMIENTO|LA DIFERENCIA)$/i.test(String(value).trim());
const sectionLabel=value=>/^(ZONA|ZONAS|SEGURIDAD|RECUPERACIÓN|RESULTADOS)(?:\s|$)/i.test(String(value).trim());
const editorialCase=value=>{
  const lower=String(value).trim().toLocaleLowerCase('es');
  return lower.charAt(0).toLocaleUpperCase('es')+lower.slice(1);
};
const aveli=JSON.parse(await readFile(new URL('./aveli.json',import.meta.url),'utf8'));
configs.push(aveli.config);
details.aveli=aveli.groups;
const heroTitle=config=>({
  'liposuccion-alta-definicion-bogota':'Liposucción de <span class="pp-title-accent">alta definición</span> en Bogotá',
  'remodelacion-costal-bogota':'Remodelación <span class="pp-title-accent">costal</span> en Bogotá',
  'mommy-makeover-bogota':'Mommy makeover en Bogotá: <span class="pp-title-accent">un plan personalizado</span>'
}[config.slug]||escape(config.title));

function approvedCopy(key){
  const blocks=details[key]?.[0]?.blocks||[];
  const rawParagraphs=blocks.filter(block=>block.type==='p').map(block=>String(block.text||'').trim()).filter(Boolean);
  const accent=rawParagraphs.find(text=>/^Frase:/i.test(text))?.replace(/^Frase:\s*/i,'')
    ||blocks.find(block=>block.type==='subhead')?.text
    ||'Un plan definido a partir de tu valoración';
  const intro=rawParagraphs.find(text=>!/^Frase:|^H1:|^Título en la página:|^EL |^LA |^ZONA|^RECUPERACIÓN|^RESULTADOS|^PREGUNTAS/i.test(text) && !/^[^.!?]{2,70} en Bogotá$/i.test(clean(text)))||accent;
  const description=intro.length<=165?intro:`${intro.slice(0,162).replace(/\s+\S*$/,'')}…`;
  return {accent:clean(accent),intro,description};
}

const procedurePhotos = {
  'abdominoplastia-bogota': 'doctor-or-05.jpg',
  'aumento-gluteos-bogota': 'doctor-or-13.jpg',
  'cirugia-lipedema-bogota': 'doctor-or-29.jpg',
  'mamoplastia-aumento-bogota': 'doctor-or-11.jpg',
  'pexia-mamaria-bogota': 'doctor-or-20.jpg',
  'reduccion-mamaria-bogota': 'doctor-or-16.jpg',
  'explantacion-mamaria-bogota': 'doctor-or-16.jpg',
  'ginecomastia-bogota': 'doctor-or-22.jpg',
  'blefaroplastia-bogota': 'doctor-or-33.jpg',
  'liposuccion-papada-bogota': 'doctor-or-10.jpg',
  'lifting-facial-bogota': 'doctor-or-07.jpg',
  'otoplastia-bogota': 'doctor-or-32.jpg',
  'bichectomia-bogota': 'doctor-surgery-side.jpg',
  'toxina-botulinica-bogota': 'doctor-or-11.jpg',
  'acido-hialuronico-bogota': 'doctor-or-07.jpg',
  'bioestimuladores-colageno-bogota': 'doctor-or-22.jpg',
  'plasma-rico-plaquetas-bogota': 'doctor-or-05.jpg',
  'skinboosters-hidratacion-bogota': 'doctor-or-32.jpg',
  'calidad-textura-piel-bogota': 'doctor-or-20.jpg',
};

for(const [key,slug,title,eyebrow,gallery] of secondarySpecs){
  const hero = 'assets/' + (procedurePhotos[slug] || 'doctor-surgery.jpg');
  configs.push({key,slug,title:`${title} en Bogotá`,eyebrow,gallery,hero,...approvedCopy(key),accent:secondaryAccents[key],className:'secondary'});
}

function renderText(text){
  const value=clean(text);
  const colon=value.indexOf(':');
  if(colon>0&&colon<65)return `<strong>${escape(value.slice(0,colon+1))}</strong>${escape(value.slice(colon+1))}`;
  return escape(value);
}

function renderBlocks(blocks,{faq=false,data=false,omit=[]}={}){
  const omitted=omit.map(value=>clean(value).toLocaleLowerCase('es'));
  const visible=blocks.filter(block=>block.type!=='p'||!skip(block.text));
  return visible.map((block,index)=>{
    const normalized=block.type==='list'?'':clean(block.text).toLocaleLowerCase('es');
    if(normalized&&omitted.includes(normalized))return '';
    if(block.type==='subhead')return `<h3>${escape(clean(block.text))}</h3>`;
    if(block.type==='list')return `<ul>${block.items.filter(item=>!skip(item)).map(item=>`<li>${renderText(item)}</li>`).join('')}</ul>`;
    const text=clean(block.text);
    if(!text)return '';
    if(sectionLabel(text))return `<h3 class="pp-section-label">${escape(editorialCase(text))}</h3>`;
    if(data&&block.type==='p'&&index%2===0)return `<h3 class="data-label">${escape(text)}</h3>`;
    if(data&&block.type==='p')return `<p class="data-value">${renderText(text)}</p>`;
    if(faq&&text.includes('?')){
      const end=text.indexOf('?')+1;
      return `<details><summary>${escape(text.slice(0,end))}</summary><p>${renderText(text.slice(end).trim())}</p></details>`;
    }
    return `<p>${renderText(text)}</p>`;
  }).join('');
}

function treatmentAreas(config,group){
  const index=group.blocks.findIndex(block=>/^ZONAS? /i.test(block.text||''));
  const areas={
    lipo:'Abdomen, cintura, espalda, flancos, brazos, muslos y otras zonas que resulten apropiadas después de una valoración.',
    aveli:'Glúteos y muslos.',
    ribs:'Región costal inferior y contorno de la cintura, según la técnica indicada.',
  }[config.key] || (index>=0 ? group.blocks[index+1]?.text : '');
  if(!areas)return '';
  const label=group.blocks[index]?.text?.toLowerCase().includes('afectar')?'Zonas que puede afectar':'Zonas de tratamiento';
  return `<div class="pp-areas"><h3>${label}</h3><p>${escape(clean(areas))}</p></div>`;
}

// The first card spans both columns. Pair the rest and widen a lone final card.
function cardWidth(index, count){
  return index===0 || (index===count-1 && count%2===0) ? 'pp-info-card-wide' : '';
}

function renderPilotCards(config,group){
  if(config.key==='lipo'){
    const blocks=group.blocks;
    const cards=[
      ['Una definición diseñada para tu cuerpo',blocks.slice(0,2)],
      ['Tecnología al servicio de la precisión',blocks.slice(2,4)],
      ['Recuperación y expectativas',blocks.slice(4,6)]
    ];
    return `<div class="pp-pilot-grid">${cards.map(([title,items],index)=>`<article class="pp-info-card ${cardWidth(index,cards.length)}"><span>0${index+1}</span><h3>${escape(title)}</h3><div class="pp-info-copy">${renderBlocks(items)}</div></article>`).join('')}</div>`;
  }
  if(!group.blocks.some(block=>block.type==='subhead')){
    const titles={
      ribs:['Una técnica que modifica la estructura','Precisión para proteger los tejidos','La recuperación también define el resultado'],
      mom:['Un plan integral después del embarazo','Un abdomen atlético, no solo plano','Un tratamiento mamario adaptado a ti']
    }[config.key]||[];
    const cards=group.blocks.filter(block=>block.type==='p'||block.type==='list').map((block,index)=>[titles[index]||`Aspecto ${index+1}`,[block]]);
    return `<div class="pp-pilot-grid">${cards.map(([title,items],index)=>`<article class="pp-info-card ${cardWidth(index,cards.length)}"><span>0${index+1}</span><h3>${escape(title)}</h3><div class="pp-info-copy">${renderBlocks(items)}</div></article>`).join('')}</div>`;
  }
  const omitted=[config.title,config.accent,config.intro].map(value=>clean(value).toLocaleLowerCase('es'));
  const sections=[];
  const prelude=[];
  let current=null;
  let skipSection=false;
  for(const block of group.blocks){
    const rawText=String(block.text||'').trim();
    if(/^Frase:/i.test(rawText))continue;
    if(block.type==='p'&&(/^\s*\d+\.\s+/.test(rawText)||/^PORTADA$/i.test(rawText)))break;
    if(block.type==='p'&&/^LA DIFERENCIA$/i.test(rawText)){
      skipSection=false;
      current={title:'Diferencias clave',blocks:[]};
      sections.push(current);
      continue;
    }
    if(block.type==='subhead'){
      const title=clean(block.text);
      skipSection=/^Datos (rápidos|clave)$/i.test(title)
        ||/^(ZONA|ZONAS)(?:\s|$)/i.test(title)
        ||/^RESULTADOS REALES$/i.test(title);
      current=skipSection?null:{title,blocks:sections.length?[]:[...prelude]};
      if(current)sections.push(current);
      continue;
    }
    if(block.type==='p'&&sectionLabel(rawText)){
      const label=clean(rawText);
      // The zone label usually produces a tiny, redundant card, while the
      // results label only repeats the gallery that is rendered below.
      skipSection=/^(ZONA|ZONAS)(?:\s|$)/i.test(label)||/^RESULTADOS REALES$/i.test(label);
      current=skipSection?null:{title:editorialCase(label),blocks:[]};
      if(current)sections.push(current);
      continue;
    }
    const normalized=block.type==='list'?'':clean(block.text).toLocaleLowerCase('es');
    if(skipSection||omitted.includes(normalized)||skip(block.text))continue;
    if(block.type==='p'&&/^(Galería|Fotografías autorizadas)/i.test(clean(block.text)))continue;
    if(current)current.blocks.push(block);else if(!skipSection)prelude.push(block);
  }
  const populated=sections.filter(section=>section.blocks.length);
  // A question with its answer already in the hero still names the introductory card.
  const question=sections.find(section=>!section.blocks.length && section.title.startsWith('¿'));
  if(question && populated[0] && !populated[0].title.startsWith('¿'))populated[0].title=question.title;
  return `<div class="pp-pilot-grid">${populated.map((section,index)=>`<article class="pp-info-card ${cardWidth(index,populated.length)} ${section.blocks.some(block=>block.type==='list')?'pp-info-card-points':''}"><span>0${index+1}</span><h3>${escape(section.title)}</h3><div class="pp-info-copy">${renderBlocks(section.blocks)}</div></article>`).join('')}</div>`;
}

function dataPairs(blocks){
  const values=blocks.filter(block=>block.type==='p').map(block=>clean(block.text)).filter(value=>value
    &&!/^(Dato|Para la web)(?:\s|\(|$)/i.test(value)
    &&!/columna de referencia|solo una guía para el doctor|no publicar|nota interna/i.test(value));
  const pairs=[];
  for(let index=0;index<values.length-1;index+=2)pairs.push([values[index],values[index+1]]);
  return pairs;
}

function embeddedData(blocks){
  const start=blocks.findIndex(block=>block.type==='subhead'&&/^Datos (rápidos|clave)$/i.test(clean(block.text)));
  if(start<0)return [];
  const end=blocks.findIndex((block,index)=>index>start&&block.type==='subhead');
  return dataPairs(blocks.slice(start+1,end<0?blocks.length:end));
}

function renderPilotData(pairs){
  return `<div class="pp-pilot-data pp-pilot-data-${pairs.length}">${pairs.map(([label,value],index)=>`<article class="pp-data-card"><span>0${index+1}</span><p>${escape(label)}</p><strong>${escape(capitalize(value))}</strong></article>`).join('')}</div>`;
}

function renderPilotTimeline(blocks){
  const stages=[];let current=null;
  for(const block of blocks){
    if(block.type==='subhead'){current={title:clean(block.text),blocks:[]};stages.push(current);continue}
    if(current)current.blocks.push(block);
  }
  return `<div class="pp-pilot-timeline">${stages.map((stage,index)=>`<article><span>0${index+1}</span><h3>${escape(stage.title)}</h3>${renderBlocks(stage.blocks)}</article>`).join('')}</div>`;
}

function renderCandidateCards(blocks,key){
  const lists=blocks.filter(block=>block.type==='list');
  const paragraphs=blocks.filter(block=>block.type==='p').map(block=>clean(block.text));
  const yesTitle=key==='aveli'?'Puedes ser candidata si':'Puedes ser candidato si';
  const noTitle='Puede no ser para ti si';
  const note=paragraphs.at(-1);
  return `<div class="pp-candidate-layout"><article class="pp-candidate-card pp-candidate-yes"><span aria-hidden="true">✓</span><h3>${escape(yesTitle)}</h3>${lists[0]?renderBlocks([lists[0]]):''}</article><article class="pp-candidate-card pp-candidate-no"><span aria-hidden="true">×</span><h3>${escape(noTitle)}</h3>${lists[1]?renderBlocks([lists[1]]):''}</article>${note?`<p class="pp-candidate-note">${escape(note)}</p>`:''}</div>`;
}

function renderRiskMatrix(blocks){
  const values=blocks.filter(block=>block.type==='p').map(block=>clean(block.text));
  const intro=values[0]||'';
  const rows=[];
  for(let index=4;index+2<values.length-1;index+=3)rows.push(values.slice(index,index+3));
  const note=values.at(-1)||'';
  return `<div class="pp-risk-intro"><p>${escape(intro)}</p></div><div class="pp-risk-grid">${rows.map(([risk,meaning,prevention],index)=>`<article><span>0${index+1}</span><h3>${escape(risk)}</h3><p>${escape(meaning)}</p><div><strong>Cómo se minimiza</strong><p>${escape(prevention)}</p></div></article>`).join('')}</div><p class="pp-risk-note">${escape(note)}</p>`;
}

function capitalize(value){return value.charAt(0).toUpperCase()+value.slice(1)}
function splitLabel(value){
  const text=clean(value);const colon=text.indexOf(':');
  return colon>0?[text.slice(0,colon),capitalize(text.slice(colon+1).trim())]:['',text];
}

function internationalContent(group){
  const paragraphs=group.blocks.filter(block=>block.type==='p').map(block=>clean(block.text));
  const lists=group.blocks.filter(block=>block.type==='list');
  const pageTitle=paragraphs.find(text=>text.startsWith('¿'))||clean(group.title);
  const questionEnd=pageTitle.indexOf('?');
  const title=questionEnd>=0?pageTitle.slice(0,questionEnd+1):pageTitle;
  const subtitle=questionEnd>=0?pageTitle.slice(questionEnd+1).trim():'';
  const intro=paragraphs.find(text=>text!==pageTitle&&!/^Cómo funciona|^Lo que debes saber/i.test(text))||'';
  const process=lists[0]?.items||[];
  const details=lists[1]?.items||[];
  return {
    title,
    html:`<div class="pp-travel-intro">${subtitle?`<h3>${escape(subtitle)}</h3>`:''}<p>${escape(intro)}</p></div><div class="pp-travel-group"><p class="eyebrow">TU PROCESO, PASO A PASO</p><div class="pp-travel-steps">${process.map((item,index)=>{const [label,text]=splitLabel(item);return `<article><span>0${index+1}</span><h3>${escape(label)}</h3><p>${escape(text)}</p></article>`}).join('')}</div></div><div class="pp-travel-group"><p class="eyebrow">ANTES DE ORGANIZAR TU VIAJE</p><div class="pp-travel-details">${details.map(item=>{const [label,text]=splitLabel(item);return `<article><h3>${escape(label)}</h3><p>${escape(text)}</p></article>`}).join('')}</div></div>`
  };
}

const treatmentImages = {};
function gallery(config){
  const photo=treatmentImages[config.slug];
  if(photo)return `<section class="pp-section treatment-view"><div class="pp-heading"><p class="eyebrow">EL PROCEDIMIENTO</p><h2>${escape(config.title)}</h2></div><button class="pp-result-image" type="button" data-lightbox-src="assets/results/${photo}.webp"><img src="assets/results/${photo}.webp" loading="lazy" alt="${escape(config.title)}"></button></section>`;
  if(config.result)return `<section class="pp-section" id="resultados"><div class="pp-heading"><p class="eyebrow">RESULTADOS</p><h2>Qué puedes esperar</h2></div><p>${escape(config.result)}</p></section>`;
  if(!config.gallery.length)return '';
  return `<section class="pp-section pp-results" id="resultados"><div class="pp-heading"><p class="eyebrow">RESULTADOS</p><h2>Antes y después</h2><p>Haz clic en cualquier imagen para verla en mayor tamaño. Cada paciente y cada proceso de recuperación son diferentes.</p></div><div class="pp-results-grid">${config.gallery.map((name,index)=>`<div class="pp-result-pair"><figure class="pp-comparison"><button class="pp-result-image" type="button" data-lightbox-src="assets/results/${name}-before.webp"><img src="assets/results/${name}-before.webp" alt="Antes, resultado ${index+1} de ${escape(config.title)}" loading="lazy"></button><figcaption>Antes</figcaption></figure><figure class="pp-comparison"><button class="pp-result-image" type="button" data-lightbox-src="assets/results/${name}-after.webp"><img src="assets/results/${name}-after.webp" alt="Después, resultado ${index+1} de ${escape(config.title)}" loading="lazy"></button><figcaption>Después</figcaption></figure></div>`).join('')}</div></section>`;
}

function faqSchema(groups){
  const faq=groups.find(group=>/preguntas frecuentes/i.test(clean(group.title)));
  if(!faq)return [];
  return faq.blocks.filter(block=>block.type==='p'&&block.text.includes('?')).map(block=>{
    const text=clean(block.text);const end=text.indexOf('?')+1;
    return {'@type':'Question',name:text.slice(0,end),acceptedAnswer:{'@type':'Answer',text:text.slice(end).trim()}};
  });
}

function page(config){
  const groups=details[config.key];
  const faq=faqSchema(groups);
  const general=groups.filter(group=>!/datos clave|preguntas frecuentes|recuperación paso a paso|pacientes internacionales/i.test(clean(group.title)));
  const quick=groups.find(group=>/datos clave/i.test(clean(group.title)));
  const recovery=groups.find(group=>/recuperación paso a paso/i.test(clean(group.title)));
  const questions=groups.find(group=>/preguntas frecuentes/i.test(clean(group.title)));
  const international=groups.find(group=>/pacientes internacionales/i.test(clean(group.title)));
  const internationalPilot=international&&['lipo','ribs','mom','aveli'].includes(config.key)?internationalContent(international):null;
  const canonical=`${base}${config.slug}`;
  const seoTitle=config.seoTitle ?? (config.slug==='calidad-textura-piel-bogota'?'Calidad y textura de la piel en Bogotá':config.title);
  const secondary=config.className==='secondary';
  const pilot=true;
  const embeddedPairs=embeddedData(groups[0].blocks);
  const pilotPairs=quick?dataPairs(quick.blocks):embeddedPairs;
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'MedicalWebPage','@id':`${canonical}#webpage`,url:canonical,name:config.title,description:config.description,inLanguage:'es-CO',about:{'@id':`${base}#doctor`}},
    {'@type':'FAQPage','@id':`${canonical}#faq`,mainEntity:faq}
  ]};
  if(config.key==='lipo'){
    const procedure = {'@type':'SurgicalProcedure','@id':canonical+'#procedimiento',name:'Liposucción de alta definición',alternateName:['Lipo HD','Liposucción HD'],url:canonical};
    schema['@graph'][0].mainEntity={'@id':procedure['@id']};
    schema['@graph'].push(procedure);
  }
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(seoTitle)} | Dr. Daniel Medina</title>
<meta name="description" content="${escape(config.description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_CO">
<meta property="og:title" content="${escape(seoTitle)} | Dr. Daniel Medina"><meta property="og:description" content="${escape(config.description)}">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="${base}assets/doctor-surgery.jpg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(seoTitle)} | Dr. Daniel Medina"><meta name="twitter:description" content="${escape(config.description)}"><meta name="twitter:image" content="${base}assets/doctor-surgery.jpg">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<link rel="stylesheet" href="assets/styles.css?v=20261207-1"><link rel="stylesheet" href="assets/final-pass.css?v=20261209-2"><link rel="stylesheet" href="assets/procedure-page.css?v=20261213-2">
<link rel="stylesheet" href="assets/updates.css?v=1">
</head>
<body class="procedure-page procedure-${config.className||config.key}${pilot?' procedure-pilot':''}">
<header class="site-header pp-header"><a class="brand" href="index.html"><img src="assets/logo-medina.svg" alt="Dr. Daniel Medina, Cirugía Plástica"></a><nav aria-label="Navegación del procedimiento"><a href="#procedimiento">Procedimiento</a>${recovery?'<a href="#recuperacion">Recuperación</a>':''}${(config.gallery.length||config.result)?'<a href="#resultados">Resultados</a>':''}${questions?'<a href="#faq">Preguntas</a>':''}</nav><div class="pp-tools"><button type="button" class="pp-lang notranslate" translate="no" aria-label="English">EN</button><a class="button button-small" href="https://wa.me/573171398481" target="_blank" rel="noopener">Agenda tu valoración</a></div></header>
<main>
<section class="pp-hero"><span class="pp-shape pp-shape-ring" aria-hidden="true"></span><div class="pp-hero-copy"><p class="eyebrow">${escape(config.eyebrow)}</p><h1>${heroTitle(config)}</h1><p class="pp-accent">${escape(config.accent)}</p><p class="lead">${escape(config.intro)}</p><div class="pp-actions"><a class="button" href="https://wa.me/573171398481" target="_blank" rel="noopener">Agendar una valoración</a><a class="button button-ghost" href="#procedimiento">Conocer el procedimiento</a></div></div><figure><img src="${config.hero}" alt="Dr. Daniel Medina durante un procedimiento"><figcaption>Dr. Daniel Medina · Cirujano plástico</figcaption></figure></section>
<section class="pp-trust" aria-label="Credenciales"><div><strong>Formación médica</strong><span>Pontificia Universidad Javeriana</span></div><div><strong>Especialización</strong><span>FUCS · Hospital de San José</span></div><div><strong>Formación complementaria</strong><span>Total Definer Fellowship</span></div>${config.key==='aveli'?'<div><strong>Miembro de número de la SCCP</strong><a href="index.html#doctor">Conoce al especialista</a></div>':''}</section>
<section class="pp-section pp-intro" id="procedimiento"><div class="pp-heading"><p class="eyebrow">EL PROCEDIMIENTO</p><h2>${escape(clean(groups[0].title))}</h2>${treatmentAreas(config,groups[0])}</div><div class="pp-prose">${pilot?renderPilotCards(config,groups[0]):`${secondary?`<h3 class="pp-content-title">${escape(config.accent)}</h3>`:''}${renderBlocks(groups[0].blocks,{omit:secondary?[config.title,config.accent,config.intro]:[]})}`}</div></section>
${general.slice(1).map((group,index)=>`<section class="pp-section pp-editorial ${index%2?'pp-soft':''}"><div class="pp-heading"><p class="eyebrow">${index?'SEGURIDAD Y CRITERIO':'PLANEACIÓN INDIVIDUAL'}</p><h2>${escape(clean(group.title))}</h2></div><div class="pp-prose">${['lipo','ribs','mom','aveli'].includes(config.key)&&/para quién/i.test(clean(group.title))?renderCandidateCards(group.blocks,config.key):config.key==='ribs'&&/^Riesgos/i.test(clean(group.title))?renderRiskMatrix(group.blocks):renderBlocks(group.blocks)}</div></section>`).join('')}
${pilotPairs.length?`<section class="pp-section pp-quick"><div class="pp-heading"><p class="eyebrow">TU PROCEDIMIENTO EN DETALLE</p><h2>Datos clave</h2><p>${escape(config.quick||'Los tiempos y las indicaciones definitivas dependen de tu valoración médica y de tu evolución.')}</p></div>${renderPilotData(pilotPairs)}</section>`:''}
${recovery?`<section class="pp-section pp-recovery" id="recuperacion"><div class="pp-heading"><p class="eyebrow">RECUPERACIÓN</p><h2>${escape(clean(recovery.title))}</h2></div><div class="pp-prose pp-timeline">${pilot?renderPilotTimeline(recovery.blocks):renderBlocks(recovery.blocks)}</div></section>`:''}
${international?`<section class="pp-section pp-international"><div class="pp-heading"><p class="eyebrow">PACIENTES DE FUERA DE BOGOTÁ</p><h2>${escape(internationalPilot?.title||clean(international.title))}</h2></div><div class="pp-prose">${internationalPilot?internationalPilot.html:renderBlocks(international.blocks)}</div></section>`:''}
${gallery(config)}
${questions?`<section class="pp-section pp-faq" id="faq"><div class="pp-heading"><p class="eyebrow">PREGUNTAS FRECUENTES</p><h2>Resolvemos tus dudas</h2></div><div class="pp-accordion">${renderBlocks(questions.blocks,{faq:true})}</div></section>`:''}
<section class="pp-cta"><p class="eyebrow">AGENDA TU VALORACIÓN</p><h2>${escape(config.cta||'Hablemos de tu plan.')}</h2>${config.lead?`<p>${escape(config.lead)}</p>`:''}<p>La información de esta página es educativa y no sustituye una valoración médica individual.</p><a class="button pp-whatsapp-button" href="https://wa.me/573171398481" target="_blank" rel="noopener" aria-label="Conversar por WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.05 3A12.85 12.85 0 0 0 5 22.4L3.2 29l6.76-1.77A12.94 12.94 0 1 0 16.05 3Zm0 23.64a10.68 10.68 0 0 1-5.44-1.49l-.39-.23-4.01 1.05 1.07-3.9-.25-.4a10.72 10.72 0 1 1 9.02 4.97Zm5.88-8.02c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.5-.16-.71.16-.22.32-.83 1.05-1.02 1.26-.19.22-.38.24-.7.08-.33-.16-1.37-.5-2.61-1.61a9.82 9.82 0 0 1-1.81-2.25c-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.22-.32.32-.54.11-.21.06-.4-.02-.56-.08-.16-.72-1.73-.99-2.37-.26-.63-.53-.54-.72-.55h-.62c-.22 0-.57.08-.86.4-.3.33-1.13 1.11-1.13 2.7 0 1.6 1.16 3.14 1.32 3.36.16.21 2.28 3.48 5.53 4.88.77.33 1.37.53 1.84.68.78.25 1.48.21 2.04.13.62-.09 1.91-.78 2.18-1.54.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38Z"/></svg><span><strong>Conversemos por WhatsApp</strong><small>Respuesta directa para agendar tu valoración</small></span><span class="pp-whatsapp-arrow">→</span></a></section>
</main>
<footer class="pp-footer-main"><a href="index.html"><img src="assets/logo-medina.svg" alt="Dr. Daniel Medina"></a><div><p>Torre Platino · Carrera 19 # 95-31 · Consultorio 606 · Bogotá</p><a class="map-card footer-map" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=Torre+Platino+Carrera+19+%2395-31+Bogot%C3%A1+Colombia" aria-label="Abrir Daniel Medina - Cirugía Plástica en Google Maps"><iframe title="Ubicación de Daniel Medina - Cirugía Plástica" src="https://www.google.com/maps?q=Torre+Platino+Carrera+19+%2395-31+Bogot%C3%A1+Colombia&amp;z=17&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"></iframe></a><div class="site-footer-links"><a href="politica-de-privacidad.html" data-es="Política de privacidad" data-en="Privacy policy">Política de privacidad</a><a href="mailto:dmnplasticsurgery@gmail.com">dmnplasticsurgery@gmail.com</a><a target="_blank" rel="noopener" href="https://www.instagram.com/dr.danielmedinan/">Instagram</a><a target="_blank" rel="noopener" href="https://g.page/r/Cbsh7niJZ2iSEBM/review">Google</a></div></div><p>Registro médico 1018470985<br>© 2026</p></footer>
<a class="whatsapp" href="https://wa.me/573171398481" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">WhatsApp</a>
<dialog class="pp-lightbox" aria-label="Imagen ampliada"><button class="pp-lightbox-close" type="button" aria-label="Cerrar imagen">×</button><img src="" alt=""></dialog>
<script src="assets/procedure-en.js?v=20261215-1"></script>
<script src="assets/procedure-page.js?v=20261215-1"></script>
<script src="assets/heading-motion.js"></script>
</body></html>`;
}

for(const config of configs)await writeFile(new URL(`${config.slug}.html`,dist),page(config));
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>${base}politica-de-privacidad</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>
  <url><loc>${base}trayectoria</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>${base}otros-procedimientos</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>
${configs.map(config=>`  <url><loc>${base}${config.slug}</loc><changefreq>monthly</changefreq><priority>${['lipo','ribs','mom','aveli'].includes(config.key)?'0.9':'0.8'}</priority></url>`).join('\n')}
</urlset>
`;
await writeFile(new URL('sitemap.xml',dist),sitemap);
console.log(`Generated ${configs.length} procedure pages`);

import { readFile, writeFile } from 'node:fs/promises';

const reviewsPath=new URL('../dist/data/reviews.json',import.meta.url);
const indexPath=new URL('../dist/index.html',import.meta.url);
const data=JSON.parse(await readFile(reviewsPath,'utf8'));
const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const translations=JSON.parse(await readFile(new URL('./review-translations.json',import.meta.url),'utf8'));
function reviewText(text){
  const es=escapeHtml(text);
  if(!Object.hasOwn(translations,text))return '<p>'+es+'</p>';
  const en=escapeHtml(translations[text]);
  return `<p data-es="${es}" data-en="${en}">${es}</p>`;
}
const cards=data.reviews.map((r,index)=>`<article class="review-slide${index===0?' active':''}" data-review-index="${index}"><span class="review-google" tabindex="0" aria-label="Publicado en Google"><span class="review-google-letter" aria-hidden="true">G</span><span class="review-google-tooltip" role="tooltip">Publicado en Google</span></span><span class="quote">“</span>${reviewText(r.text)}<div class="review-author"><span class="avatar">${escapeHtml(r.author.charAt(0))}</span><div><strong>${escapeHtml(r.author)}</strong><small>${'★'.repeat(r.rating)} · Google${Object.hasOwn(translations,r.text)?'<span data-es="" data-en=" · Translated from Spanish"></span>':''}</small></div></div></article>`).join('');
const reviewSchema=data.reviews.map(r=>({
  '@type':'Review',
  author:{'@type':'Person',name:r.author},
  reviewRating:{'@type':'Rating',ratingValue:r.rating,bestRating:5},
  reviewBody:r.text
}));
let html=await readFile(indexPath,'utf8');
const rendered=`<!-- REVIEWS:START -->${cards}<!-- REVIEWS:END -->`;
if(html.includes('<!-- REVIEWS:START -->')) html=html.replace(/<!-- REVIEWS:START -->[\s\S]*?<!-- REVIEWS:END -->/,rendered);
else html=html.replace(/<div class="review-track">[\s\S]*?<\/div><div class="review-controls">/,`<div class="review-track">${rendered}</div><div class="review-controls">`);
html=html.replace(/<script type="application\/ld\+json" id="reviews-schema">[\s\S]*?<\/script>/,`<script type="application/ld+json" id="reviews-schema">${JSON.stringify({'@context':'https://schema.org','@type':'Physician','@id':'https://manumanuel-max.github.io/dr-daniel-medina-preview/#doctor',name:'Dr. Daniel Medina',review:reviewSchema})}</script>`);
const faq=[...html.matchAll(/<details[^>]*>\s*<summary[^>]*data-es="([^"]+)"[^>]*>[\s\S]*?<\/summary>\s*<p[^>]*data-es="([^"]+)"/g)].map(match=>({'@type':'Question',name:match[1],acceptedAnswer:{'@type':'Answer',text:match[2]}}));
html=html.replace(/<script type="application\/ld\+json" id="faq-schema">[\s\S]*?<\/script>/,`<script type="application/ld+json" id="faq-schema">${JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq})}</script>`);
await writeFile(indexPath,html);
console.log(`Rendered ${data.reviews.length} reviews and ${faq.length} FAQs into index.html`);
await import('./build-procedure-pages.mjs');

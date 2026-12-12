import { readFile, writeFile } from 'node:fs/promises';

const required=['GBP_CLIENT_ID','GBP_CLIENT_SECRET','GBP_REFRESH_TOKEN','GBP_ACCOUNT_ID','GBP_LOCATION_ID'];
const missing=required.filter(key=>!process.env[key]);
if(missing.length)throw new Error(`Missing secrets: ${missing.join(', ')}`);

const tokenResponse=await fetch('https://oauth2.googleapis.com/token',{
  method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},
  body:new URLSearchParams({client_id:process.env.GBP_CLIENT_ID,client_secret:process.env.GBP_CLIENT_SECRET,refresh_token:process.env.GBP_REFRESH_TOKEN,grant_type:'refresh_token'})
});
if(!tokenResponse.ok)throw new Error(`OAuth refresh failed: ${tokenResponse.status}`);
const {access_token}=await tokenResponse.json();
const endpoint=`https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(process.env.GBP_ACCOUNT_ID)}/locations/${encodeURIComponent(process.env.GBP_LOCATION_ID)}/reviews?pageSize=50&orderBy=updateTime%20desc`;
const response=await fetch(endpoint,{headers:{authorization:`Bearer ${access_token}`}});
if(!response.ok)throw new Error(`Google Business Profile reviews failed: ${response.status} ${await response.text()}`);
const payload=await response.json();
const ratingValue={ONE:1,TWO:2,THREE:3,FOUR:4,FIVE:5};
const reviews=(payload.reviews||[]).map(review=>({
  id:review.reviewId,
  author:review.reviewer?.displayName||'Paciente de Google',
  profilePhotoUrl:review.reviewer?.profilePhotoUrl||null,
  rating:ratingValue[review.starRating],
  relativeTime:'Google Reviews',
  createTime:review.createTime,
  updateTime:review.updateTime,
  text:review.comment||''
})).filter(review=>review.text && review.rating);
if(!reviews.length)throw new Error('No usable reviews returned. Keeping the current reviews.');
const file=new URL('../dist/data/reviews.json',import.meta.url);
const current=JSON.parse(await readFile(file,'utf8'));
current.updatedAt=new Date().toISOString();
current.reviews=reviews;
await writeFile(file,JSON.stringify(current,null,2)+'\n');
console.log(`Synced ${reviews.length} Google reviews`);

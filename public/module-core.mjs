// Pure helpers: route resolution, safe X links and local guide intent.
export const moduleRoutes=['about','army','factory','radar','hall','intel'];
export const homeRoutes=['home','market','ecosystem','countdown','community'];
export function routeFor(hash){const key=String(hash||'').replace(/^#/,'');return moduleRoutes.includes(key)?{page:key,anchor:null}: {page:'home',anchor:homeRoutes.includes(key)?key:'home'};}
export function armyRank(count){return count>=3?"King's Guard":count>0?'Scout':'Recruit';}
export function searchX({query,days=0,likes=0,sort='live'},now=new Date()){
 let q=String(query??'').trim().slice(0,120);if(!q)return '';
 if([1,7].includes(Number(days))){const d=new Date(now);d.setUTCDate(d.getUTCDate()-Number(days));q+=' since:'+d.toISOString().slice(0,10);}
 if([100,1000,10000].includes(Number(likes)))q+=' min_faves:'+Number(likes);
 const u=new URL('https://x.com/search');u.searchParams.set('q',q);u.searchParams.set('f',sort==='top'?'top':'live');return u.href;
}
export function canonicalPost(raw){
 try{const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password||u.port||!['x.com','www.x.com','twitter.com','www.twitter.com'].includes(u.hostname))return '';
 const m=u.pathname.match(/^\/([A-Za-z0-9_]{1,15})\/status\/(\d{1,25})\/?$/i);if(!m)return '';return 'https://x.com/'+m[1].toLowerCase()+'/status/'+m[2];}catch{return '';}
}
export function guideIntent(raw){const q=String(raw??'').toLowerCase();if(/wallet|phantom|connect|firma|cartera/.test(q))return 'wallet';if(/token|mint|contract|\bca\b|buy|price|solana|comprar|precio/.test(q))return 'token';if(/meme|factory|gallery|hall|png|imagen/.test(q))return 'meme';if(/radar|viral|trend|twitter|tendencia/.test(q))return 'radar';if(/mission|army|rank|join|enlist|saturday|countdown|misi[oó]n|rango|unir/.test(q))return 'mission';if(/origin|story|what is|about|historia|qu[eé] es/.test(q))return 'origin';return 'unknown';}

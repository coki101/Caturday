import {routeFor,armyRank,searchX,canonicalPost,guideIntent} from './module-core.mjs';
import {saturday,isMint,answers} from './core.mjs';
const el=id=>document.getElementById(id);
function read(key,fallback){try{return JSON.parse(localStorage.getItem('caturday:'+key))??fallback;}catch{return fallback;}}
function write(key,v){try{localStorage.setItem('caturday:'+key,JSON.stringify(v));return true;}catch{return false;}}
function route(){
 const {page,anchor}=routeFor(location.hash);
 el('homeView').hidden=page!=='home';
 document.querySelectorAll('[data-page]').forEach(s=>s.hidden=s.dataset.page!==page);
 document.querySelectorAll('.module-nav a').forEach(a=>{const active=a.hash==='#'+page;if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 document.title=page==='home'?'CATURDAY — Saturday Belongs to Cats':el(page+'-title').textContent+' — CATURDAY';
 requestAnimationFrame(()=>{if(page==='home'&&anchor!=='home')el(anchor)?.scrollIntoView({block:'start'});else window.scrollTo(0,0);});
}
window.addEventListener('hashchange',route);route();
// Profile reflects the existing UTC mission storage without inventing points or global ranks.
function profile(){
 const name=read('callsign',''),t=saturday(),raw=read('missions:'+t.week,[]);
 const count=Array.isArray(raw)?new Set(raw.filter(n=>Number.isInteger(n)&&n>=0&&n<3)).size:0;
 el('armyName').textContent=typeof name==='string'&&name?name:'Unregistered recruit';el('armyRank').textContent=armyRank(count);el('armyProgress').setAttribute('aria-valuenow',String(count));el('armyProgressFill').style.width=(count/3*100)+'%';el('badgeDownload').disabled=!(typeof name==='string'&&name);
 const pad=n=>String(n).padStart(2,'0');el('armyClock').textContent=(t.active?'Caturday live · ends in ':'Next Saturday · ')+t.days+'d '+pad(t.hours)+'h '+pad(t.minutes)+'m '+pad(t.seconds)+'s UTC';
}
profile();setInterval(profile,1000);new MutationObserver(profile).observe(el('armyStatus'),{childList:true,characterData:true,subtree:true});
el('badgeDownload').addEventListener('click',()=>{
 const name=read('callsign','');if(typeof name!=='string'||!name)return;const t=saturday(),raw=read('missions:'+t.week,[]),count=Array.isArray(raw)?new Set(raw.filter(n=>[0,1,2].includes(n))).size:0;
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#23063b"/><stop offset="1" stop-color="#66168b"/></linearGradient></defs><rect x="10" y="10" width="980" height="580" rx="45" fill="url(#g)" stroke="#ffc52e" stroke-width="6"/><text x="500" y="135" text-anchor="middle" font-family="Arial" font-size="54" fill="#ffd347" font-weight="bold">CATURDAY · CAT ARMY</text><text x="500" y="280" text-anchor="middle" font-family="Arial" font-size="56" fill="white" textLength="'+Math.min(800,Math.max(56,name.length*34))+'" lengthAdjust="spacingAndGlyphs">'+escape(name)+'</text><text x="500" y="380" text-anchor="middle" font-family="Arial" font-size="46" fill="#ffd347">'+escape(armyRank(count))+'</text><text x="500" y="455" text-anchor="middle" font-family="Arial" font-size="27" fill="#f1d9ff">'+count+'/3 weekly missions · '+t.week+'</text><text x="500" y="530" text-anchor="middle" font-family="Arial" font-size="22" fill="#f1d9ff">Personal community card · self-reported local progress</text></svg>';
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})),a=document.createElement('a');a.href=url;a.download='caturday-member.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
});
el('shareKingdom').addEventListener('click',async()=>{
 const url=new URL(location.href);url.hash='home';try{if(navigator.share)await navigator.share({title:'CATURDAY',text:'Saturday belongs to cats.',url:url.href});else if(navigator.clipboard){await navigator.clipboard.writeText(url.href);el('missionStatus').textContent='Kingdom link copied. Share it with a friend.';}else el('missionStatus').textContent='Share this link: '+url.href;}catch(e){if(e.name!=='AbortError')el('missionStatus').textContent='Share this link: '+url.href;}
});
el('radarForm').addEventListener('submit',e=>{e.preventDefault();const url=searchX({query:el('radarQuery').value,days:Number(el('radarTime').value),likes:Number(el('radarLikes').value),sort:el('radarSort').value});if(url)window.open(url,'_blank','noopener,noreferrer');});
function savedPosts(){const v=read('watchlist',[]);return Array.isArray(v)?v.filter(x=>x&&canonicalPost(x.url)).slice(0,20):[];}
function showWatch(){const list=savedPosts(),root=el('watchItems');root.replaceChildren();if(!list.length){const p=document.createElement('p');p.textContent='No saved signals yet.';root.append(p);return;}
 for(const item of list){const row=document.createElement('div');row.className='watch-row';const a=document.createElement('a');a.href=canonicalPost(item.url);a.target='_blank';a.rel='noopener noreferrer';a.textContent=(item.title||a.href)+' ↗';const remove=document.createElement('button');remove.type='button';remove.className='button purple';remove.textContent='Remove';remove.addEventListener('click',()=>{if(write('watchlist',savedPosts().filter(x=>canonicalPost(x.url)!==canonicalPost(item.url))))showWatch();else el('watchStatus').textContent='Could not update local storage.';});row.append(a,remove);root.append(row);}
}
el('watchForm').addEventListener('submit',e=>{e.preventDefault();const url=canonicalPost(el('watchUrl').value),title=el('watchTitle').value.trim().slice(0,60),list=savedPosts(),status=el('watchStatus');if(!url){status.textContent='Enter a valid HTTPS X/Twitter post URL.';return;}if(list.some(x=>canonicalPost(x.url)===url)){status.textContent='This post is already saved.';return;}if(list.length>=20){status.textContent='Watchlist full. Remove a post first.';return;}if(!write('watchlist',[{url,title},...list])){status.textContent='Local storage unavailable.';return;}e.target.reset();status.textContent='Post saved.';showWatch();});showWatch();
// Transparent, local conversational guide. Text is inserted safely, never executed.
const guide={
 origin:answers.origin+' Read the full story in About.',
 mission:answers.mission+' Enlist and check off tasks in Cat Army. Progress is local.',
 token:()=>{const m=String(window.CATURDAY?.mint||'').trim();return isMint(m)?'The configured Solana mint is '+m+'. Verify it before using Buy. Market values depend on an indexed trading pair.':answers.token;},
 wallet:'Use Connect Wallet in the header, then Connect Phantom. This only reads your public address; no transactions or signatures are requested.',
 meme:'Open Meme Factory, choose artwork or upload a photo, edit the captions and export PNG. Save to Hall keeps a private 540px copy.',
 radar:'Open Viral Radar to search X by topic, date, likes and sort. You can save real post URLs to your personal watchlist.',
 unknown:'I can help with the project story, weekly missions, token status, Phantom wallet, meme creation or Viral Radar. Choose one of those topics.'
};
function addChat(who,body,cls){const msg=document.createElement('div');msg.className='chat-message '+cls;const strong=document.createElement('strong');strong.textContent=who;const p=document.createElement('p');p.textContent=body;msg.append(strong,p);el('chatLog').append(msg);while(el('chatLog').children.length>41)el('chatLog').firstElementChild.remove();el('chatLog').scrollTop=el('chatLog').scrollHeight;}
function ask(q,intent){addChat('You',q,'user-message');const value=guide[intent]??guide.unknown;addChat('The King',typeof value==='function'?value():value,'king-message');}
el('kingForm').addEventListener('submit',e=>{e.preventDefault();const q=el('kingQuestion').value.trim();if(!q)return;ask(q,guideIntent(q));e.target.reset();});
el('topics').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ask(b.textContent,b.dataset.topic||b.dataset.guide);});
el('clearChat').addEventListener('click',()=>{el('chatLog').replaceChildren();addChat('The King','Welcome back. What would you like to know?','king-message');});

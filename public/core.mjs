// Shared pure functions, also imported by the automated tests.
export function isMint(value) {
  if (typeof value !== 'string' || !/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value)) return false;
  const alphabet='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let n=0n; for(const ch of value) n=n*58n+BigInt(alphabet.indexOf(ch));
  let bytes=0; while(n>0n){bytes++;n>>=8n;}
  return bytes+(value.match(/^1*/)?.[0].length||0)===32;
}
export function saturday(now=new Date()) {
  const day=new Date(now);day.setUTCHours(0,0,0,0);
  const back=(day.getUTCDay()+1)%7;day.setUTCDate(day.getUTCDate()-back);
  const active=now.getUTCDay()===6;
  const target=new Date(day);target.setUTCDate(target.getUTCDate()+(active?1:7));
  let s=Math.max(0,Math.ceil((target-now)/1000));
  return {active,week:day.toISOString().slice(0,10),days:Math.floor(s/86400),hours:Math.floor(s/3600)%24,minutes:Math.floor(s/60)%60,seconds:s%60};
}
export function safeSocial(value,hosts) {
  try {const u=new URL(value);return u.protocol==='https:'&&hosts.includes(u.hostname)&&!u.username&&!u.password?u.href:'';}catch{return '';}
}
export const missions=['Create a meme in the Factory','Discover a feline post on X','Share the Caturday spirit with a friend'];
export const answers={origin:'For six days humans rule. On Saturday, the cats claim the internet. Caturday HQ is an independent celebration of that culture.',mission:'Make a meme. Discover a cat post. Share a laugh. Your weekly missions reset on Saturdays at midnight UTC.',token:'The official mint will appear in the header when announced. Verify it independently before interacting with any token.'};

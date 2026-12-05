import {cp,mkdir,writeFile,rm} from 'node:fs/promises';
import {isMint,safeSocial} from '../public/core.mjs';
// Only public values belong in this static bundle.
await rm('dist',{recursive:true,force:true});await mkdir('dist');
await cp('public','dist',{recursive:true});
const keys=['TOKEN_MINT','TWITTER_URL','TELEGRAM_URL'];
if(keys.some(k=>process.env[k]!==undefined)){
 const cfg={mint:process.env.TOKEN_MINT?.trim()||'',twitter:process.env.TWITTER_URL||'',telegram:process.env.TELEGRAM_URL||''};
 if(cfg.mint&&!isMint(cfg.mint))throw new Error('TOKEN_MINT must be a 32-byte base58 Solana address');
 if(cfg.twitter&&!safeSocial(cfg.twitter,['x.com','twitter.com','www.x.com']))throw new Error('Invalid TWITTER_URL');
 if(cfg.telegram&&!safeSocial(cfg.telegram,['t.me','telegram.me']))throw new Error('Invalid TELEGRAM_URL');
 await writeFile('dist/config.js','window.CATURDAY = Object.freeze('+JSON.stringify(cfg)+');\n');
}console.log('Caturday static build ready in dist');

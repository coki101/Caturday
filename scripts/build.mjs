import {cp,mkdir,writeFile,rm,readFile} from 'node:fs/promises';
import {isMint,safeSocial,socialHosts} from '../public/core.mjs';
import vm from 'node:vm';
// Build a static bundle. Merge individual public environment variables with the repo config.
const sandbox={window:{}};vm.runInNewContext(await readFile('public/config.js','utf8'),sandbox);
const cfg={...sandbox.window.CATURDAY};
for(const [key,env] of Object.entries({mint:'TOKEN_MINT',twitter:'TWITTER_URL',telegram:'TELEGRAM_URL',discord:'DISCORD_URL',youtube:'YOUTUBE_URL'})){if(process.env[env]!==undefined)cfg[key]=process.env[env].trim();}
if(cfg.mint&&!isMint(cfg.mint))throw new Error('TOKEN_MINT must be a 32-byte base58 Solana address');
for(const [key,hosts] of Object.entries(socialHosts))if(cfg[key]&&!safeSocial(cfg[key],hosts))throw new Error('Invalid '+key+' URL');
await rm('dist',{recursive:true,force:true});await mkdir('dist');await cp('public','dist',{recursive:true});
await writeFile('dist/config.js','window.CATURDAY = Object.freeze('+JSON.stringify(cfg)+');\n');
console.log('Caturday static build ready in dist');

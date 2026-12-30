// Search Pinterest and make a contact sheet, through the pinterest MCP's own module.
// node pins.mjs OUT_FOLDER "query one" "query two" ...      then: python pins.py OUT_FOLDER [A-3 B-7 ...] to download originals
import {pathToFileURL,fileURLToPath} from 'url';import fs from 'fs';import path from 'path';
const here=path.dirname(fileURLToPath(import.meta.url));
const at=[process.env.PINTEREST_MCP_DIR,path.join(here,'..','mcp','pinterest'),path.join(here,'..','..','..','mcp','pinterest')].filter(Boolean).find(d=>fs.existsSync(path.join(d,'node_modules'))&&fs.existsSync(path.join(d,'src','pinterest.js')));
if(!at){console.error('Pinterest MCP is not installed: see references/setup.md');process.exit(1)}
const m=await import(pathToFileURL(path.join(at,'src','pinterest.js')).href),[out,...Q]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const o={};
await Promise.all(Q.map(async(q,i)=>{const k=String.fromCharCode(65+i);try{o[k]=(await m.searchPins(q,{limit:16,media:'image'})).pins}catch(e){o[k]=[];console.log(k,'failed:',e.message.slice(0,100))}}));
fs.writeFileSync(path.join(out,'search.json'),JSON.stringify(o,null,1));Q.forEach((q,i)=>console.log(String.fromCharCode(65+i),o[String.fromCharCode(65+i)].length,q));

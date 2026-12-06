import {bundle} from '@remotion/bundler';
import {openBrowser,selectComposition,renderStill} from '@remotion/renderer';
import fs from 'node:fs';
const serveUrl=await bundle({entryPoint:'src/index.tsx',publicDir:'public',outDir:process.cwd()+'/build'});
const browser=await openBrowser('chrome',{browserExecutable:process.env.REMOTION_BROWSER_EXECUTABLE||null});
const comp=await selectComposition({serveUrl,id:'Watch',puppeteerInstance:browser});
console.log('Composition',comp.width,comp.height,comp.fps,comp.durationInFrames);
const dir=process.argv[2]||'out/stills';fs.mkdirSync(dir,{recursive:true});
for(const sec of process.argv.slice(3).map(Number)){await renderStill({composition:comp,serveUrl,frame:Math.round(sec*60),output:`${dir}/${sec.toFixed(2).padStart(6,'0')}.png`,scale:.5,puppeteerInstance:browser});}
await browser.close({silent:true});console.log('done');

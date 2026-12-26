// node snap.cjs out.png t1 t2 ... : contact sheet straight from the timeline
const {chromium}=require('playwright');const fs=require('fs'),cp=require('child_process');
(async()=>{const [out,...ts]=process.argv.slice(2);const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>document.fonts.ready);const d=fs.mkdtempSync('/tmp/snap');let i=0;
for(const t of ts){await p.evaluate(t=>{window.__timelines.main.seek(+t,false)},t);await p.screenshot({path:`${d}/${String(i++).padStart(3,'0')}.png`})}await b.close();
cp.execSync(`ffmpeg -v error -y -i ${d}/%03d.png -vf "scale=360:-1,tile=6x${Math.ceil(i/6)}:padding=6" -frames:v 1 ${out}`)})()

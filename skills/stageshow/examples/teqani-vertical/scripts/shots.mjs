import { chromium } from 'playwright';
import { spawn } from 'child_process';
import fs from 'fs';
// node shots.mjs still t1 t2 ...   |  node shots.mjs video out.mp4 fps dur
const [mode, ...args] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('ERR', e.message));
await p.goto('http://127.0.0.1:8791/film8.html');
await p.waitForFunction('window.__ready===true', null, { timeout: 60000 });
if (mode === 'still') {
  fs.mkdirSync('stills', { recursive: true });
  for (const t of args.map(Number)) { await p.evaluate(t => window.seek(t), t); await p.screenshot({ path: `stills/${t.toFixed(2)}.jpg`, type: 'jpeg', quality: 85 }); }
} else {
  const [out, fps, dur] = [args[0], +args[1], +args[2]];
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(dur * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.seek(t), i / fps);
    const buf = await p.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 60 === 0) console.log('frame', i, '/', n);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
}
await b.close();

// Render frames of a lesson film page to H.264, frame-exact (each frame is window.seek(t), a pure function of t).
//   node render.mjs <page.html> <out.mp4> <fps> <firstFrame> <endFrame> [port]
//   node render.mjs <page.html> --stills <outdir> t1 t2 ...          (JPEG stills for a storyboard)
// Serve engine/ first: (cd engine && python3 -m http.server 8791). Split long films into ranges and run them in
// parallel, then join the parts with ffmpeg concat (-c copy).
import { createRequire } from 'module';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
const require = createRequire(path.resolve(path.dirname(new URL(import.meta.url).pathname), '../engine/package.json'));
const { chromium } = require('playwright');
const [page, a2, ...rest] = process.argv.slice(2);
const port = process.env.PORT || 8791;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(`http://127.0.0.1:${port}/${page}`);
await p.waitForFunction('window.__ready===true', null, { timeout: 60000 });
if (a2 === '--stills') {
  const [dir, ...ts] = rest; fs.mkdirSync(dir, { recursive: true });
  for (const t of ts.map(Number)) { await p.evaluate((t) => window.seek(t), t); await p.screenshot({ path: `${dir}/${t.toFixed(2)}.jpg`, type: 'jpeg', quality: 85 }); }
} else {
  const [fps, f0, f1] = rest.map(Number);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', '-r', String(fps), a2], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = f0; i < f1; i++) {
    await p.evaluate((t) => window.seek(t), i / fps);
    const buf = await p.screenshot({ type: 'jpeg', quality: 94 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 60 === 0) console.log(a2, 'frame', i);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r));
}
await b.close();

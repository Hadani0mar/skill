// node render.mjs                -> out/lesson12.mp4 (1080x1920, 60fps, motion blur)
// node render.mjs still 0 6.9 15 -> out/still-<seconds>.jpeg
// CHROME=/path/to/chrome-headless-shell is optional; FFmpeg must be on PATH.
import {bundle} from '@remotion/bundler';
import {ensureBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';

const SUB = 3; // shutter samples per output frame
const FPS = 60;
const browserExecutable = process.env.CHROME || null;
if (!browserExecutable) await ensureBrowser();
fs.mkdirSync('out', {recursive: true});
const serveUrl = await bundle({entryPoint: 'src/index.tsx', publicDir: 'public'});
const comp = (inputProps) => selectComposition({serveUrl, id: 'Film', inputProps, browserExecutable});

if (process.argv[2] === 'still') {
  const composition = await comp({});
  for (const s of process.argv.slice(3)) {
    await renderStill({composition, serveUrl, frame: Math.round(Number(s) * FPS), output: `out/still-${s}.jpeg`, imageFormat: 'jpeg', browserExecutable});
  }
} else {
  const inputProps = {sub: SUB};
  await renderMedia({composition: await comp({}), serveUrl, codec: 'wav', outputLocation: 'out/audio.wav', browserExecutable});
  await renderMedia({
    composition: await comp(inputProps), inputProps, serveUrl, codec: 'h264', crf: 9, jpegQuality: 92, pixelFormat: 'yuv420p',
    outputLocation: 'out/samples.mp4', browserExecutable,
    onProgress: ({progress}) => process.stdout.write(`\r${Math.round(progress * 100)}%`),
  });
  // Average the samples in 12-bit RGB: averaging in 8-bit YUV tints the greys green.
  const v = `[0:v]scale=in_range=pc:in_color_matrix=bt601,format=gbrp12le,tmix=frames=${SUB}:weights='${Array(SUB).fill(1).join(' ')}',select='eq(mod(n\\,${SUB})\\,${SUB - 1})',setpts=N/${FPS}/TB,scale=out_range=tv:out_color_matrix=bt709,format=yuv420p[v]`;
  const a = '[1:a]loudnorm=I=-14:TP=-1.3:LRA=9,aresample=48000[a]';
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', 'out/samples.mp4', '-i', 'out/audio.wav', '-filter_complex', `${v};${a}`, '-map', '[v]', '-map', '[a]', '-r', String(FPS),
    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.2', '-preset', 'medium', '-crf', '15', '-maxrate', '20M', '-bufsize', '30M', '-g', '60', '-bf', '2',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-ac', '2', '-b:a', '192k', '-movflags', '+faststart', 'out/lesson12.mp4'], {stdio: 'inherit'});
  console.log('\nout/lesson12.mp4');
}

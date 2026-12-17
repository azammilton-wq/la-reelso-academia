// Chunked render: a fresh browser every CH frames (the page's memory climbs ~20 MB/frame, so long runs crash).
// node tools/render_chunks.mjs <project> <out.mp4> [fps=24] [parallel=2] [chunk=120]   (run with LIB set)
import fs from 'fs'; import path from 'path'; import { spawn, execFileSync } from 'child_process';
const LIB = process.env.LIB || '/root/lemo-opuscar';
const { openDemo, closeServer } = await import(path.join(LIB, 'core/render/page.mjs'));
const [dir, out, fpsA, parA, chA] = process.argv.slice(2);
const FPS = +(fpsA || 24), PAR = +(parA || 2), CH = +(chA || 120), W = 1080, H = 1920;
const seg = path.join(path.dirname(out), '.chunks'); fs.mkdirSync(seg, { recursive: true });
let { browser, page } = await openDemo(dir, { w: W, h: H });
const DUR = await page.evaluate(() => window.DUR); await browser.close();
const TOTAL = Math.round(DUR * FPS), jobs = []; for (let a = 0; a < TOTAL; a += CH) jobs.push([a, Math.min(TOTAL, a + CH)]);
let next = 0; const t0 = Date.now();
async function worker() {
  while (next < jobs.length) {
    const j = next++, [a, b] = jobs[j], f = path.join(seg, `c_${String(j).padStart(3, '0')}.mp4`);
    if (fs.existsSync(f) && fs.statSync(f).size > 0) continue;            // resume after a crash
    const { browser, page } = await openDemo(dir, { w: W, h: H });
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', f + '.tmp.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise(r => ff.on('close', r));
    for (let k = a; k < b; k++) {
      await page.evaluate(t => window.render(t), k / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); const code = await closed; await browser.close();
    if (code !== 0) throw new Error('ffmpeg failed on chunk ' + j);
    fs.renameSync(f + '.tmp.mp4', f);
    console.log(`chunk ${j + 1}/${jobs.length}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
}
await Promise.all([...Array(PAR)].map(worker));
fs.writeFileSync(path.join(seg, 'list.txt'), jobs.map((_, j) => `file 'c_${String(j).padStart(3, '0')}.mp4'`).join('\n'));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', path.resolve(out)], { cwd: seg });
fs.rmSync(seg, { recursive: true, force: true }); closeServer();
console.log('done', out, TOTAL, 'frames');

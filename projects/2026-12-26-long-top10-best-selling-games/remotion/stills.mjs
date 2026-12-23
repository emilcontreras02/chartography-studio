import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const HS='/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const times = process.argv.slice(2).map(Number);
for (const id of ['Top10']) {
  const comp = await selectComposition({serveUrl, id, browserExecutable: HS});
  for (const t of times) await renderStill({composition: comp, serveUrl, output: `out/s${t}.png`, frame: Math.round(t*30), browserExecutable: HS, scale: 0.5});
}
const th = await selectComposition({serveUrl, id: 'Thumb', browserExecutable: HS});
await renderStill({composition: th, serveUrl, output: 'out/thumb.png', frame: 0, browserExecutable: HS});
console.log('ok');

// Bundles the homepage runtime (classic scripts that share globals) into public/home/app.js.
import { readFileSync, writeFileSync } from 'node:fs';
const dir = new URL('../src/home/', import.meta.url), read = f => readFileSync(new URL(f, dir), 'utf8');
const boards = { flight: 'board_MFC_RSX_25.json', wrist: 'board_daredevil_wrist_module.json', chris: 'board_mini_chris_box.json' };
const head = [
  "const IMGS = { me: '/home/portrait.webp', launch: '/home/launch.webp', payload: '/home/payload.webp' };",
  "const PORTS = { me: '/home/portrait.webp', p10: '/home/portrait.webp' };",
  'const BOARDS = {' + Object.entries(boards).map(([k, f]) => `${k}:${read(f).trim()}`).join(',') + '};'
].join('\n');
const files = ['util.js', 'haptics.js', 'content.js', 'poweron.js', 'engine.js', 'combo.js', 'site.js', 'main.js'];
const out = head + '\n' + files.map(f => `/* ${f} */\n${read(f)}`).join('\n');
writeFileSync(new URL('../public/home/app.js', import.meta.url), out);
console.log('public/home/app.js', Math.round(out.length / 1024) + ' KB');

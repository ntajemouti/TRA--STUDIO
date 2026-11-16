// Writes worker/sizes.json: byte size of every video in dist/, used for Range responses.
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const sizes = {};
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const abs = join(dir, name);
    const st = statSync(abs);
    if (st.isDirectory()) walk(abs);
    else if (/\.(mp4|webm|mov|m4v)$/i.test(name)) sizes['/' + relative('dist', abs).split(sep).join('/')] = st.size;
  }
};
walk('dist');
writeFileSync(new URL('./sizes.json', import.meta.url), JSON.stringify(sizes, null, 2) + '\n');
console.log(`worker/sizes.json: ${Object.keys(sizes).length} videos`);

// Writes worker/sizes.json: byte size of every video in dist/, used for Range responses.
import { readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const sizes = {};
for (const dir of ['videos', 'reels']) {
  const abs = join('dist', dir);
  if (!existsSync(abs)) continue;
  for (const name of readdirSync(abs)) {
    const st = statSync(join(abs, name));
    if (st.isFile()) sizes[`/${dir}/${name}`] = st.size;
  }
}
writeFileSync(new URL('./sizes.json', import.meta.url), JSON.stringify(sizes, null, 2) + '\n');
console.log(`worker/sizes.json: ${Object.keys(sizes).length} videos`);

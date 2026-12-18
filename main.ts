// Boost-x entry: hand the four quote posts to the grader.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw);
if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  console.error('POSTS.json must list exactly four posts');
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify(data, null, 2) + '\n');
for (const url of data.posts) console.log(url);
console.log(`boost-x: ${data.posts.length} post(s) handed in`);

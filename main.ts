// Boost-x handoff: validate the quote list, then copy it to the output folder.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourceFile = join(sourceDir, "POSTS.json");

if (!existsSync(sourceFile)) {
  console.error(`missing ${sourceFile}`);
  process.exit(1);
}

const parsed: unknown = JSON.parse(readFileSync(sourceFile, "utf8"));
const posts = (parsed as { posts?: unknown }).posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json needs a posts list with one to four entries");
  process.exit(1);
}

const pattern = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error(`not a post address: ${String(post)}`);
    process.exit(1);
  }
}

const unique = [...new Set(posts as string[])];
if (unique.length !== posts.length) {
  console.error("POSTS.json lists the same post twice");
  process.exit(1);
}
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "POSTS.json"), JSON.stringify({ posts: unique }, null, 2) + "\n");
console.log(`boost-x ready: ${unique.length} quote post(s)`);
for (const post of unique) console.log(` - ${post}`);

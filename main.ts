// boost-x-daily-20261217-2000
// Validates POSTS.json (1-4 X post URLs) and writes canonical posts.json.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const inputPath = join(botDir, "POSTS.json");

let raw: string;
try {
  raw = readFileSync(inputPath, "utf8");
} catch {
  fail(`cannot read POSTS.json at ${inputPath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail('POSTS.json must be a JSON object like {"posts":[...]}');
}
const extraKeys = Object.keys(data).filter((key) => key !== "posts");
if (extraKeys.length > 0) {
  fail(`POSTS.json has unexpected key(s): ${extraKeys.join(", ")}`);
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) fail('POSTS.json "posts" must be an array of URLs');
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must contain 1-4 URLs, got ${posts.length}`);
}

// X handles are 1-15 chars of [A-Za-z0-9_]; status ids are decimal digits.
const pattern =
  /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;
const seen = new Set<string>();
posts.forEach((post, index) => {
  if (typeof post !== "string") {
    fail(`posts[${index}] must be a string URL, got ${typeof post}`);
  }
  if (post !== post.trim()) {
    fail(`posts[${index}] has leading/trailing whitespace: ${JSON.stringify(post)}`);
  }
  if (!pattern.test(post)) {
    fail(
      `posts[${index}] is not a valid X status URL ` +
        `(expected https://x.com/<handle>/status/<digits>): ${post}`,
    );
  }
  if (seen.has(post)) fail(`posts[${index}] duplicates an earlier URL: ${post}`);
  seen.add(post);
});

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : join(process.cwd(), "out"));
mkdirSync(outputDir, { recursive: true });

const canonical = JSON.stringify({ posts }) + "\n";
writeFileSync(join(outputDir, "posts.json"), canonical, "utf8");
console.log(`wrote ${posts.length} post(s) to ${join(outputDir, "posts.json")}`);

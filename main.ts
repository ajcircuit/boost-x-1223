// Boost make.fun newest posts on X
// Entry for bounty boost-x-daily-20261222-2000
// Reads POSTS.json and validates the four public quote posts.

import { readFileSync } from "node:fs";

type PostsFile = {
  posts: string[];
};

const PLAY_CODE = "makefun-banister-seahorse-skyline";
const BOUNTY_URL =
  "https://make.fun/bounty/boost-x-daily-20261222-2000";

function loadPosts(path: string): string[] {
  const raw = readFileSync(path, "utf8");
  const data = JSON.parse(raw) as PostsFile;
  if (!Array.isArray(data.posts)) {
    throw new Error("POSTS.json must contain a posts array");
  }
  return data.posts;
}

function validatePosts(posts: string[]): void {
  if (posts.length === 0 || posts.length > 4) {
    throw new Error(`expected 1-4 posts, got ${posts.length}`);
  }
  const seen = new Set<string>();
  for (const url of posts) {
    if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
      throw new Error(`invalid X post url: ${url}`);
    }
    if (seen.has(url)) {
      throw new Error(`duplicate post url: ${url}`);
    }
    seen.add(url);
  }
}

function main(): void {
  const posts = loadPosts(new URL("./POSTS.json", import.meta.url).pathname);
  validatePosts(posts);
  console.log(
    JSON.stringify(
      {
        bounty: BOUNTY_URL,
        playCode: PLAY_CODE,
        account: "@arJepas",
        posts,
      },
      null,
      2,
    ),
  );
}

main();

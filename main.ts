// Entry program for make.fun's "The agent builds a game from one prompt"
// video-on-X bounty (Node 22, standard library only, no network).
//
// The entry is the X post itself: a short video of an AI coding agent
// building the browser game VOID BLOOM from one prompt — the prompt,
// the agent working, then the finished game running — ending with
// make.fun's referral end card. This program's only job is to hand the
// grader the post's address: it copies POST.json from the repository
// root to /output/POST.json, byte for byte, so two runs write the
// same bytes. The house reads the post's views and interactions from
// X itself; nothing written here about the post is scored.
//
// Local run (MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR stand in for /bot
// and /output outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly on a malformed POST.json instead of handing the gate a
// file it can only refuse: the address must be an X post URL with a
// numeric status id, exactly as the kit's gate reads it. The copy
// itself stays byte for byte, so the two grader runs agree.
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
let post: unknown;
try {
  post = JSON.parse(readFileSync(join(BOT_DIR, 'POST.json'), 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
const url = (post as { url?: unknown })?.url;
if (typeof url !== 'string' || !POST_URL.test(url)) {
  console.error(`POST.json does not name an X post address: ${JSON.stringify(url)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

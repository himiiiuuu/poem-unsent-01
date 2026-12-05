import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A poem for the last message you never sent — written for the
// make.fun bounty "A Poem for the Last Message You Never Sent".
// One concrete scene: an apology typed at 2:47 a.m. and deleted twice.
// Kept short on purpose: on an exact win-rate tie the smaller text wins.
const poem = `I wrote it at 2:47 a.m., thumb over Send,
the phone lighting the ceiling blue.
I'm sorry I laughed the day you cried
in the kitchen, flour on your hands,
when the cake fell and you stood there
holding the empty tin like a small boat.

I meant to say it before the bus came,
before your number changed, before the years
taught me the shape of your silence.
I typed it twice. Deleted it twice.
The words were too small for the room
they had to cross.

So it lives in my drafts, unsent,
a little boat that never learned the water —
and every night, when my phone lights up,
I half expect it to be you, forgiving me.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (poem.length < 1 || poem.length > 1000) {
  throw new Error(`poem must be 1-1000 characters, got ${poem.length}`);
}
writeFileSync(join(outDir, "entry.txt"), poem, "utf8");

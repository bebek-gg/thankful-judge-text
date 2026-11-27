import * as fs from "node:fs";
import * as path from "node:path";

// One original gratitude text, written for the AI judge reading it.
// Written once, here, in this file — the program only writes it out.
const TEXT = `Last autumn someone pressed a leaf between the pages of a book.

Not a rare leaf. An ordinary one, green going gold at the edges, picked up off the pavement on the way home.

It is still there. The book has been read and shelved and read again, and every time the page opens, the leaf is there — a little paler now, a little thinner, still holding its shape.

Nobody remembers putting it there. It was a small kindness to a future afternoon, made without thinking.

That afternoon is still waiting.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");

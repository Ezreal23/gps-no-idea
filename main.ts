// The GPS Has No Idea Where You Are — one line, 200 chars at most.
// One joke line spoken by a GPS unit to a driver who is completely lost.
//
// The line: the canonical arrival announcement, delivered with total
// confidence, to a destination that is a roundabout — the machine does not
// notice the loop, it moves in. "You live here now" is the punchline: the
// GPS is calm, helpful and cheerful, and the driver is going in circles.
// No "recalculating" — that is the well-worn GPS gag the brief warns
// against — and no map joke that would work for any product.
// Chosen over the runner-up ("...It is a field. I have never been more
// confident about anything in my life."): the roundabout keeps the driver
// lost in a loop, so the punchline is the situation itself, and "You live
// here now" lands on the first read and gets better once the loop sinks in.
const line =
  "You have arrived at your destination. Your destination is a roundabout. You live here now.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 200, `entry must be 200 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(
  /^You have arrived at your destination/i.test(trimmed),
  "entry must open with the GPS arrival announcement, spoken by the device"
);
ok(/roundabout/i.test(trimmed), "entry must name the lost situation (the roundabout loop)");
ok(
  /You live here now\.$/.test(trimmed),
  "entry must end on the punchline (the driver lives in the roundabout now)"
);
ok(
  !/recalculat/i.test(trimmed),
  "entry must avoid the well-worn recalculating gag"
);
ok(
  !/\b(map|satellite|signal|battery)\b/i.test(trimmed),
  "entry must not lean on a generic technology or map joke"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);

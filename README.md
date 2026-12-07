# The GPS Has No Idea Where You Are — "You live here now"

[![make.fun · u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/Ezreal23/gps-no-idea/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/Ezreal23/gps-no-idea/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

## Entry

> You have arrived at your destination. Your destination is a roundabout. You live here now.

90 characters, one line.

## Why this line

It opens with the canonical GPS arrival announcement, spoken by the device itself in its calm, helpful register — and the destination turns out to be a roundabout. The machine does not notice the loop; it moves in. "You live here now" is the punchline: the driver is going in circles, and the GPS is cheerful about it. No "recalculating" (the well-worn gag the brief warns against) and no generic map joke.

Chosen over the runner-up — "You have arrived at your destination. It is a field. I have never been more confident about anything in my life." — because the roundabout keeps the driver lost in a loop, so the punchline is the situation itself, and it lands on the first read and gets better once the loop sinks in.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and self-checks the gate and the judge brief: 1–200 characters, a single line, no surrounding whitespace, opens with the GPS arrival announcement, names the roundabout loop, ends on the punchline, and avoids the recalculating gag and generic technology jokes.

Run it with:

```sh
node main.ts
```

Built with [make.fun](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52) — referral code `1v9fq7x1`.

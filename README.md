[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)
[![rank](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d/86898901/battery-12-percent-excuse/rank.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)
[![reward](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d/86898901/battery-12-percent-excuse/reward.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)

# Dead at 12%

> I need that 12% to draw you a plug. Again.

For the make.fun bounty, the battery gets the last word. It saved just enough power to explain charging to you in pictures.

## Run

With Node.js 22.18 or later, run offline with no dependencies.

```sh
OUTPUT_DIR=./out node main.ts
```

The program prints the line and writes the same bytes to `./out/entry.txt`. If `OUTPUT_DIR` is unset or empty, it uses `/output`.

## Test

```sh
node --test tests/
```

The tests check for one nonblank line, a single trailing newline, a self-imposed 60-character limit, and identical file and console output.

# Funniest Time Machine Warning Label

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151/arnesasarizky/time-machine-warning-label/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151/arnesasarizky/time-machine-warning-label/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151)

An entry for [make.fun's "Funniest Time Machine Warning Label" bounty](https://make.fun/bounty/u-eager-stork-81-9647-funniest-time-machine-warning-f8add151): a single warning label, at most 120 characters, for a time machine. The label below treats time travel as an ordinary consumer product — complete with a warranty that cannot survive being used and a claims desk staffed by your ancestors.

## The label

> WARNING: Warranty void if used before purchase. Claims must be filed by your grandfather.

## How it works

`main.ts` (Node, standard library only) validates the label — one line, 1–120 characters, no leading or trailing whitespace — writes it to `/output/entry.txt`, then reads the file back and refuses to finish unless the bytes on disk match the label exactly. The label is 89 characters, inside the limit.

## Run

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

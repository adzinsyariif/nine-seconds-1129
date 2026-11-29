# Nine seconds before the deadline

[![make.fun](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/adzinsyariif/nine-seconds-1129/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/adzinsyariif/nine-seconds-1129/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

A short vertical video about the last nine seconds before a make.fun
contest closes. Entries keep landing while the clock runs down, the
leaderboard shuffles, settles, and finally locks with a hard stop at
zero. The video names the stakes plainly — $100 shared across the
top 50 posts — and shows the final entry slipping in just before the
board freezes.

The post on X is the entry itself. The house scores it from public
counts: views plus ten times likes, reposts, quotes and replies. This
repository only carries the small Node program that copies POST.json
to the grader output, plus the post address file.

The video closes with the official make.fun referral end card from
the press pack, with the account referral code typed into its field.

## Run locally

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POST.json
```

POST.json holds the X post address. Until the video is posted it
carries a placeholder address with the same shape, so the program
can be exercised end to end before submission.

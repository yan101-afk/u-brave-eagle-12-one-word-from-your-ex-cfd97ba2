# One Word From Your Ex

Entry for the make.fun bounty "One Word From Your Ex"
(`u-brave-eagle-12-one-word-from-your-ex-cfd97ba2`).

`main.ts` scores a shortlist of candidate words against the judge's
criteria (funny, stings with recognition, fresh, lands instantly)
and writes the winner — **Avoidant** — to `entry.txt`. Modern breakup
vocabulary, the ex's actual diagnosis: painfully honest, relatable,
and the sting is the joke.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt   # Avoidant
```

Node 22+, standard library only, no network. Deterministic: repeated
runs produce byte-identical output.

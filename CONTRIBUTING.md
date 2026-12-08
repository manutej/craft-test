# Help us get it right

The most useful contribution is a disagreement from someone who tests for a living.

**Short on time?** [The review page](https://craft-test-seven.vercel.app/review/index.html) takes about 20 minutes: six claims to argue with and six questions.

## Argue with the map

Every cell in the atlas comes from [research/domain.json](research/domain.json): which technique sees which failure, may meet it, or is blind to it.
These are judgements. If one is wrong, [open a map issue](https://github.com/manutej/craft-test/issues/new/choose) and say what you have seen happen.

To change it yourself:

1. Edit `research/domain.json`.
2. Run `npm run map`. Ten laws must hold; the message names the one you broke.
3. Run `npm run atlas` so the page matches.

## Answer the interview

[evals/INTERVIEW.md](evals/INTERVIEW.md) asks about your last year of testing. About 30 minutes, or 8 for the starred questions. Any order, skip freely. Where the skills had no answer
for you, we have a gap. Leave out names and anything confidential.

## Change a skill

1. Edit `RULES.md` or a page under `skills/`. Ports in `dist/` are generated.
2. Run `npm run ports && npm run atlas && npm run check`. Node 18 or later, nothing to install.
3. A claim about the world needs a source in [wiki/SOURCES.md](wiki/SOURCES.md), marked `retrieved` or `recalled`.

Changing the checker in `skills/operadic-testing/scripts`? `npm run mutate` must still catch every planted bug.

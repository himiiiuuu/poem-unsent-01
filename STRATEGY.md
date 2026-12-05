# Strategy

The judge weighs, in order: (1) the poem is about the last message never
sent, (2) how strongly it makes the reader feel that message, (3) imagery,
(4) rhythm and language, (5) originality. The tie-break after win rate is
smaller text, then earlier submission.

## Choices

- **One concrete scene, not a summary of feelings.** The whole poem is a
  single moment: 2:47 a.m., thumb over Send, an apology for laughing the
  day someone cried in the kitchen, flour on their hands, a fallen cake.
  A specific memory beats ten generic metaphors — the judge rewards the
  feeling carried by a scene, not explained.
- **One image, carried through.** The empty cake tin "like a small boat"
  returns in the last stanza as "a little boat that never learned the
  water": the unsent message itself. The image does the emotional work
  instead of the poem stating it.
- **The twist is in the last two lines.** The poem ends not with the
  sender's guilt but with the sender half-expecting the other person's
  forgiveness — the message that was never sent is still, every night,
  waited for as if it might arrive from the other side.
- **Short on purpose: 612 characters.** Well under the 1000-character
  gate, and the smaller text wins an exact win-rate tie. Nothing in the
  poem is decoration; every line earns its place.
- **Deterministic, no network, no extra files.** `main.ts` writes only
  the poem to `$MAKEFUN_OUTPUT_DIR/entry.txt` and guards the 1–1000
  character gate itself.

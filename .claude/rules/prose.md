# Prose rules

These apply to every piece of text a person will read: page copy, headings, navigation and button labels, alt text, titles and meta descriptions, error and empty states, README, brand specs, and docs. They do not apply to code, code comments, or commit messages.

The aim is copy that reads as written by a specific person about a specific thing. The phrasing habits listed in section 5 are symptoms. The usual cause is a sentence with nothing specific to say, so the rules start with content.

## 1. Content comes from the project and the owner

- Write only what you can back from the repo, from the OS repo, from what the owner told you, or from a source you can link. Never invent numbers, benchmarks, customers, testimonials, user counts, history, or motivations.
- When a passage needs a fact you don't have, put `TODO(copy): <the question>` in a draft or ask the owner, and list the open questions at the end of your turn. Never ship a literal `TODO(copy)` in rendered HTML (`integrations/no-notes.mjs` fails the build if one reaches `dist/`).
- Before drafting a page, write one sentence for yourself naming who reads it and what they came to find out. If you can't, ask the owner.
- Read `docs/voice.md` before writing and match it: sentence length, grammatical person, humor, bluntness, what it leaves unsaid. Follow the owner's habits even where they break a rule below. Preserve Nick's own blog passages. Jokes, opinions, and personality come from the owner's material only.

## 2. Sentences and punctuation

- Use the specific: the name, number, command, version, file, limit, date. Write "parses a 2 GB log in 4 s on an M2 Air" in place of a speed adjective. If a sentence has no specific to offer, it probably has nothing to say, so cut it.
- Open with the thing itself. The first sentence of a page says what this is and who it's for.
- Make each point once. Don't restate it in the next sentence, at the end of the paragraph, or at the end of the page.
- Use plain verbs: is, has, does, runs, costs, lets you.
- Call a thing by one name every time.
- A list has as many items as there are things to list. Two is fine, and so is four.
- When you're correcting a belief the reader really holds, say so once. Otherwise state the claim directly and skip the thing it isn't.
- Write full sentences whose length follows the content. Contractions are fine. "You" is fine.
- Say what the thing doesn't do, what's unfinished, and what's awkward about it.
- Punctuate with periods, commas, and parentheses. Don't use Unicode em dashes (`—`) or ASCII double hyphens (`--`) as prose dashes (`--` is for CLI flags only). Watch for em-dash displacement: don't replace dashes with semicolon splices (`;`) or chains of explanatory colons joining independent clauses. Break long thoughts into separate sentences instead.
- Use straight apostrophes (`'`) instead of curly apostrophes (`’`).
- Use US English everywhere: `color`, `recolor`, `labeled`, `canceled`, `enroll`, `enrollment`, `artifact`, `gray`, `center`, `centered`, `anymore` (not `any more`), `afterward`, `behavior`, `customize`, `organization`, `favor`.

## 3. Canonical naming and brand guardrails

- **Session states:** `Working`, `Your turn`, `Needs you`, `Stopped` in the Agents app UI (do not mix `Running`, `Waiting for you`, or `Ended` in UI copy; when documenting `pulsar agent sessions` CLI output, state explicitly that the CLI prints `running`, `waiting`, `ended`).
- **App and UI names:** `Changes` (not `Diff` or `diffs`), `Inbox` (not `Global Inbox`), `Restore` (not `Unarchive`), `Project folder` / `Folder`, `Themes` (not `the theme picker`), `Welcome to Pulsar` (not `the welcome`), `Pulsar Settings` vs `GNOME Settings` explicitly.
- **Platform terms:** `NVIDIA` in prose (`nvidia` only in flags, slugs, image names, or JSON keys), `GTK 4` / `GTK 3` (with a space), `vanilla` image (not `standard`), `Antigravity CLI` in prose (`agy` only in commands or flags), `Codex CLI`, `Gemini CLI`, `GameMode` (or `gamemode` only as a command/package name), `Podman` in prose (`podman` in commands), `gamescope` lowercase.
- **Positioning (`PRODUCT.md`):**
  - Never pitch Pulsar as `"Silverblue+"` or `"what Pulsar adds on top of Silverblue"`, and never name, link, or compare other opinionated distros.
  - Never lead copy with `"Fedora"`. State Fedora Silverblue plainly only where it is a technical fact (such as install or provenance).
  - Never use adjective lists in brand chrome. Ban the retired triad `"stylish, atomic, modern"` / `"stylish, atomic, agentic"`.
  - Keep the locked brand lines (`"Your lighthouse in the sky."` and `"Linux that's beautiful out of the box and rolls back when something breaks."`) and authentic owner theme descriptions (`Eclipse`, `Regolith`, `Magnetosphere`, `Redshift`) intact.

## 4. Pages

- A section exists because there is content for it. Don't start from the stock layout (hero tagline, three feature cards, FAQ, closing call to action that repeats the hero) and then write text to fill it.
- Headings, labels, and UI copy use sentence case and name what's under them. Marketing display headers stay punchy and follow The Balanced-Stack Rule in `DESIGN.md` (shorter line at least 75% of the longer line's rendered width in Isophase Sans Bold, max 6.5em per line).
- Buttons and links say what happens when you click: `"Download Pulsar"`, `"Install Pulsar"`, `"Download the ISO"`, `"Open an issue on GitHub"`. Never use vague CTAs like `"Get started"` or `"Let us know."`.
- Use a list when items are parallel and prose when you're explaining. Bold marks the one thing a skimming reader must not miss. No emoji in copy. No generic `> **Tip:**` or `> **Note:**` callout boxes.
- Titles, meta descriptions, and alt text follow the same rules. They describe what's on the page or in the image.

## 5. Reread for these before you finish

Each of these is a reflex. When you find one, rewrite the sentence around a specific fact, or cut it. Swapping in a synonym or a neighboring construction (a semicolon where the dash was, `"rather than X, Y"` where `"not X, but Y"` was) leaves the problem in place.

- Sentences that tell the reader something matters, marks a shift, reflects a trend, or plays a role.
- A comma followed by an "-ing" clause that tacks on analysis (`", ensuring that..."`, `", making it..."`).
- Setup lines that exist to tee up the next one: a short question answered immediately, a colon before a reveal, `"Here's the thing"`.
- Denial followed by correction (`"It's not X, it's Y"`, `"rather than X, Y"`), and the clipped version (`"No X. No Y. Just Z."`).
- Three adjectives, three nouns, or three clauses in a row where the count came from habit.
- Text about the text: announcing what a section will cover, summarizing what it covered, `"let's"`, `"in short"`, `"written up here"`.
- Runs of two- or three-word sentences used for drama.
- Words that vouch for your own sincerity or turn up the volume (`honestly`, `truly`, `cleanly`, `reliably`, `actually`), and stacked hedges (`"can often help to"`).
- Figurative words for abstract things where a literal word exists: ideas or files that `"live"`, `"sit"`, `"stand"`, or `"land"` somewhere, problems you `"navigate"`, a `"landscape"`, a `"journey"`, apps that `"wear"` a palette.
- Promises of transformation and product-page adjectives (`seamless`, `robust`, `comprehensive`, `tactile`, `effortless`, `delightful`, `vibrant`, `cutting-edge`, `first-class`).
- Audience sweeps (`"Whether you're a... or a..."`) and false ranges (`"from X to Y"`).
- Programming `else` used in English prose (`"else CPU"` -> `"otherwise CPU"`).
- A last line that sums up, looks to the future, or tries to be quotable. End on the last piece of information.

## 6. Check

- Reread the finished copy as the visitor and delete every sentence they wouldn't miss.
- Run `npm run prose` (`node scripts/prose-lint.mjs`) and deal with every hit. A hit can be legitimate, such as a verbatim owner quotation in `docs/voice.md` or a literal CLI flag. Leave those only when explicitly justified.
- Run `npm run build:checked` (build, `design-rules`, `no-notes`, `seo-check`, and `prose-lint`).
- Passing the linter means the known patterns are absent. It doesn't mean the copy is good.

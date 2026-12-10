# Voice

Nick's own writing, word for word, typos included. Match it; don't describe it.

The repo had none: every commit without an AI co-author trailer is either a
release bot or a merge. All passages below are from Nick's draft of the
Pulsar 26.11.1 post, pasted into a Claude Code session on 2026-11-09
(`src/content/blog/pulsar-26-11-1.md`).

## 1. The opening

Source: 26.11.1 draft, paragraph 1.

> Pulsar 2026.11.1 is here, and with it comes better coding agent session management and notifications when they need your intervention, a new Spotlight-inspired command menu at Super+Space, and  much more consistent theming tweaks to GNOME and GTK apps, as well as glass that better adheres to theme colors.

## 2. Why the release is late

Source: 26.11.1 draft, paragraph 2.

> Unfortunately, this release couldn't make it in time for release of Fedora 45 and GNOME 51, which carry most of the improvements to Pulsar this month - but that doesn't stop us from shipping a few more of our own.

## 3. A feature, explained

Source: 26.11.1 draft, "Agents you can leave running", paragraph 1.

> tmux is now part of Pulsar's base image, and as a result, now you can add a `--tmux` flag to a `pulsar agent run` call which will handle all the intricacies of tmux session registration for you. They can still be named like a normal tmux session, and if an agent needs your intervention, it will notify you via system notifications.

## 4. Walking through commands

Source: 26.11.1 draft, "Agents you can leave running", paragraph 3.

> It opens a new tmux session named `work`. You can leave and resume the session as normal, or use `pulsar agent attach` to attach to the last session. Of course `pulsar agent attach work` can be used for named sessions. You can also pass `--worktree` to have it use its own git worktree for its work.

## 5. A feature with a condition

Source: 26.11.1 draft, "Agents you can leave running", paragraph 4.

> It also supports being able to undo the work in a session, provided the agent's working folder is a git repository. Just run `pulsar agent undo <name>` to puts a project’s files back the way they were when the session started. And you can go back to the modified state in one command by "redoing" it with `pulsar agent undo <name> --redo`.

## 6. Pointing at the GUI

Source: 26.11.1 draft, "Agents you can leave running", paragraph 5.

> Finally, you can view your sessions in the terminal with `pulsar agent sessions`, and see usage on a specific session with `pulsar agent usage <name>`. If you're more inclined to see this visually, a new "Agents" section has been added to the Pulsar Settings app.

## 7. Introducing a feature, then a list

Source: 26.11.1 draft, "A quick command menu".

> To facilitate quicker operation of Pulsar settings, as well as opening apps and searching local files, a new command menu is available with Super+Space. It's similar in spirit to launchers like Spotlight or Raycast. Use it to:
>
> * Change themes, check for Pulsar updates, or open the Agents section in Pulsar Settings quickly
> * Search for and launch installed apps by filtering them by name
> * Search local files by fileneme
> * Do quick math and copy it to the clipboard, or any of these number operations:
>     * a sum: 2^10, 15% of 80
>     * a conversion: 5 mi in km, 100 f in c, 2 GiB in MB, 255 in hex
>     * money: 100 usd in eur
>     * a date: in 90 days, days until dec 25
>
> If you use multiple keyboard layouts, you can still swap with Shift+Super+Space. If you have more than two, the command menu will instead move to Super+/.

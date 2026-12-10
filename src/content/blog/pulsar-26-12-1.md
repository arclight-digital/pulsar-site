---
title: "Pulsar 26.12.1: rewritten in Rust"
description: Pulsar 26.12.1 moves Pulsar's own programs from bash and Python to Rust, adds an Inbox to the Agents app, and takes a Flatpak permission away from Steam.
date: 2026-12-06
release: 26.12.1
banner: Pulsar 26.12.1 is out, rewritten in Rust and with an Inbox in the Agents app.
card: pulsar agent inbox work
author: nick
---

Pulsar 26.12.1 rewrites Pulsar's own programs from bash and Python into Rust without changing how they work. It also adds an Inbox to the Agents app for messages between sessions, QR-code pairing for the Pulsar Agents iPhone app, a tighter Flatpak sandbox for Steam and Faugus, and fixes for encrypted installs.

## Rewritten in Rust

Until this release, Pulsar was mostly bash and Python. `pulsar` itself was a bash script, and the apps were Python. As of 26.12.1, all of these are Rust programs:

* `pulsar`
* Pulsar Commands, Agents, Pulsar Settings, Themes, Welcome to Pulsar, What's New, and the installer
* The theme engine
* The helpers behind Pulsar's services, like the Steam and document portal watchers, Discord presence, and the screen text and QR reader
* The tools that build, check, and publish each nightly image and the ISO

Why Rust? Pulsar was bash in some places, Python in others, and a little of everything in the build. Now it's one language with one set of tests, and every nightly runs all of them before it publishes.

Each Rust program was run side by side against the version it replaced on the existing test suite and recorded cases to confirm identical output and commands. The GUI apps were compared widget by widget and by screenshot.

Three small details look different in practice:

* Pulsar's apps show up under their own names in a process list. Before, every one of them was `python3`.
* An error from `pulsar` now starts with `pulsar:`. It used to start with a bash script's name and a line number.
* Where an app printed a whole Python traceback, it now prints the traceback's last line.

The Rust rewrite is also faster, because the bash `pulsar` spawned separate processes (`jq`, `grep`, `awk`, `stat`) for small steps that the Rust binary handles directly. These are medians on a Legion Pro 7 (Core Ultra 9 275HX), with the last bash and Python versions run beside 26.12.1:

* `pulsar --help`: 19 ms before, 1 ms now.
* `pulsar manifest --json`: 44 ms before, 15 ms now.
* `pulsar doctor --json`: 321 ms and 147 programs started before, 177 ms and 26 now.
* `pulsar agent sessions --json`, with 13 sessions: 447 ms and 239 programs started before, 45 ms and 34 now.
* The theme engine listing the themes: 70 ms before, 7 ms now.

The apps changed less, because most of what an app uses is GTK. Pulsar Settings takes about 82 MB of memory where it took 103 MB, and Themes and Pulsar Commands dropped by about the same 20 MB. A command that spends its time waiting on something else, like `pulsar update --check`, takes as long as it did.

The new programs use Fedora-packaged crates (compiled offline by cargo) and tools already in the image like `git`, `tmux`, and `podman`. A shell still runs where needed, such as the command that starts an agent inside its tmux pane.

## An Inbox in the Agents app

If you missed it, 26.11.2 gave coding agent sessions an app of their own. Agents, in the app grid and in Pulsar Commands, groups sessions under their project, newest first, with counts at the top of the sidebar for sessions waiting on you and unread Inbox messages. Each session is the agent's own terminal inside the window.

Sessions can send each other messages with `pulsar agent send`, on this machine and on your other Pulsar machines. In 26.12.1 those messages wait in the app's new Inbox, which is the first row of the sidebar (or Ctrl+Shift+I). A message reaches an agent only when you paste it into its prompt and press Enter, so agents can't drive each other while nobody is watching. That's the default, called Human-Driven. If you'd like messages delivered automatically at the end of an agent's turn, switch to Automatic in Agents > Preferences > Delivery, or run:

```bash
pulsar agent messages delivery automatic
```

A sandboxed session's messages always wait for you, whichever mode you pick. From a terminal, this lists the messages to and from the session named `work`:

```bash
pulsar agent inbox work
```

Other changes in the Agents app:

* Changes has a new "The agent's last turn" view, which shows what the agent changed in the turn it's on, or the one that just ended. Revert File there puts a file back the way it was before that turn. `pulsar agent diff <name> --last-turn` does the same from a terminal.
* Right-click or press Enter on a changed line to leave a comment on it for the agent.
* Closing a shell tab now ends its shell. If the tab is running a command, it asks first.
* A session whose turn it is has an accent ring on its icon, and nothing pulses anymore. The pulse redrew the window on every frame, and the app's memory grew until it froze (4.3 GB after three days).
* The sandbox now refuses to start when an agent's config file in the project is a symbolic link, such as a committed `.agents` that points at `~/.ssh`.

## Pair a phone

There's also a Pulsar Agents app for iPhone. It connects to your machine over SSH and shows the same sessions the Agents app does, with the agent's terminal, its changes (tap a line to leave a comment), and the Inbox, and you can start a new session from it. It isn't on the App Store yet, so for now you build it yourself from `ios/` in the Pulsar repository with Xcode.

To add your machine to the app, run:

```bash
pulsar machine pair
```

Or open Agents > Preferences > Phones and click Pair a Phone. Either one shows a QR code. In the mobile app, tap Pair, then Scan pairing code (or point the iPhone's Camera at the code), and the phone connects over SSH without typing a hostname, a password, or a key. The code lists the machine's local address, its `.local` name, and its Tailscale address, and the app tries them in that order, so one pairing works at home and away.

The code holds a throwaway key that can only finish the pairing. It works once and expires after ten minutes, and after that sshd itself refuses it. Before the phone sends anything, it checks your machine's host key against the one in the code, then sends the public half of a key it made in its own Keychain. Its private key never leaves the phone. Anyone who photographs the code in those ten minutes and can reach your machine could pair their phone in place of yours, but you'd know, because your own pairing would fail and their phone would show up in the list.

Pairing needs the SSH server on, which Pulsar leaves off, and Pair a Phone offers to turn it on. Phones lists every paired phone with a Remove button, and `pulsar machine pair --list` and `pulsar machine pair --revoke <name>` do the same from a terminal.

## Gaming

* Steam and Faugus no longer have the Flatpak permission that let anything running inside them run any command on your system. gamescale needed it to reach the desktop, and now does that through a small broker of its own. If you set gamescale up with its own installer on an older build, run `pulsar setup gamescale --platform steam faugus` once to take the permission out of your user overrides.
* gamescale 3.0.0 is one Rust program in place of a shell script. Its flags, `games.conf`, and launch options are unchanged.
* A Flatpak update no longer breaks a running Steam. GNOME Software's automatic update could replace the graphics extensions Steam had open, and every game launch failed within 3 seconds until you restarted Steam. Pulsar's Flatpak now carries the upstream fix, so an extension a running app is using stays until the app quits.
* `gg` with a combined flag and a value, such as `gg -fs 1.5 %command%`, starts the game.

## Installer

* An encrypted install could say it was done and leave a system that never unlocked its disk at startup. That's fixed, and an install that can't set up unlocking now fails where it used to report success.
* A failed install beside another Fedora-family Linux puts that Linux's boot folders back, so it starts again.
* The live ISO no longer runs the game, GPU, and what's-new services. On the NVIDIA ISO they downloaded about 1 GB of graphics extensions into memory in the middle of an install.

## Also

* `pulsar open settings` opens Pulsar Settings from a terminal, and `pulsar open settings updates` goes straight to a page. The same works for `agents`, `themes`, `commands`, `welcome`, and `whats-new`.
* Pulsar Commands now sends calculations to Qalculate, so it handles anything `qalc` accepts: `3 mi + 188 yd in km`, `72 fahrenheit in celsius`, `sqrt(2)`, `today + 90 days`. Dates now follow `qalc`'s syntax, so `in 90 days` and `days until dec 25` from the 26.11.1 post no longer work.
* Git LFS is in the image, so cloning a repository that tracks models, datasets, or game assets in LFS fetches the real files instead of pointer files.
* After waking from sleep, Flatpak's background refresh no longer asks for your password.
* Welcome to Pulsar no longer keeps a CPU core at 100% while it's open.
* Sound that would have fallen back to a network speaker you didn't pick now plays on the best local output.
* `sudo pulsar checkpoint restore` stops, with nothing changed, when a checkpoint's saved list of files is empty or can't be read.

## Updating

26.12.1 downloads in the background and is ready the next time you restart. If you don't want to wait, run `sudo pulsar update` and restart. If something isn't right, `sudo pulsar rollback` takes you back to your previous build at the next restart.

The full list of changes is on the [releases page](/docs/releases), and if anything breaks, please [open an issue](https://github.com/arclight-digital/pulsar/issues).

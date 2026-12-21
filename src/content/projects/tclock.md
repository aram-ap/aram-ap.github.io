---
title: tclock
summary: A big-digit terminal clock that also counts down to a time you give it, with 27 digit styles, 45 themes and animated backgrounds.
year: "2026"
role: Author
stack: [Python]
order: 6
status: ongoing
links:
  - { label: GitHub, url: "https://github.com/aram-ap/tclock" }
cover: ./img/tclock-demo.svg
coverAlt: tclock showing the time 08:30:00 with a countdown to 11:30:00 underneath
---

tclock is a terminal clock in the style of tty-clock. It shows the time in big digits, and if you give it a target time (`tclock 11:30am`), a second set of digits counts down to it underneath. It uses only Python's standard library.

```sh
brew install aram-ap/tclock/tclock
tclock 11:30am
```

## What it can do

- **27 digit styles**, from blocks and braille to split-flap cards, a word clock and FIGlet fonts.
- **Any colours** for the digits and background, kept readable together.
- **45 themes** from popular colour schemes like Dracula, Nord, Catppuccin and Tokyo Night.
- **Nine animated backgrounds**, including gradients, falling code and fire, plus audio bars from [cava](https://github.com/karlstav/cava) that move with whatever is playing.

![All 27 digit styles, each showing 12:34](./img/tclock-styles.svg)

It installs with Homebrew on macOS and Linux. An Arch Linux package is ready and waits on the AUR, which isn't accepting new accounts right now.

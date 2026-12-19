# Changelog

## 1.0.0 — 2026-12-19

First release.

- Timed typing tests (30s / 60s / 120s) across Everyday, Work, Code-ish and Numbers passages (9 original passages), timer starting on first keystroke.
- Live net WPM, raw WPM, accuracy and countdown, each with a plain-language helper.
- Results panel with verdict bands, correct/wrong counts and best streak; results auto-save to the ledger.
- Ledger with best WPM, average of last 5, bar chart of last 10, goal WPM with progress, copy summary, remove samples, two-tap erase all. Three labelled sample results seeded on first visit.
- Weak-key QWERTY heatmap with top-3 weakest keys and a generated drill passage.
- Six lessons (home/top/bottom row, numbers, punctuation, speed bursts) with persisted Done marks at 90%+ accuracy.
- Finger guide, custom-text passages (sanitised, 600-char cap), six plain-language guides including a worked WPM example.
- Cinematic intro (tap to skip, quick on return), 3-step first-visit coach, Ken Burns photography, warm editorial ivory/espresso/bronze design.
- Everything stored locally under localStorage key `typekit_v1`; no backend, no signup.
- QA: 93 jsdom assertions passing, zero uncaught JS errors.

Mobile note: the layout is checked at small widths so the typing sheet stays readable on phones.
Keyboard note: a physical keyboard gives the most honest WPM; the timer starts on your first keystroke.
QA note: run qa-test.js against index.html before publishing changes.
Published: TypeKit 1.0.0 is live on GitHub Pages — type faster, one honest minute at a time.

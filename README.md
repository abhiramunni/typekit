# TypeKit — Type Faster, One Honest Minute at a Time

A free, friendly typing-speed trainer styled like a newspaper typewriter desk: an ivory paper sheet for the test, a ledger of your results, a weak-key heatmap, six short lessons, and plain-language guides. No signup, no backend, no tracking — everything runs in your browser.

**Live:** https://abhiramunni.github.io/typekit/

## What it does

- **Timed tests** — 30, 60 or 120 seconds across four kinds of words: Everyday, Work, Code-ish and Numbers (9 original passages). Click the paper and type; the clock starts on your first keystroke. Correct letters turn dark ink, mistakes glow terracotta, backspace fixes the last letter.
- **Live stats** — net WPM, raw WPM, accuracy and seconds left, updated as you type, each with a plain "what this means" line.
- **Honest results** — net WPM, accuracy, correct/wrong letter counts, best streak, and a plain-words verdict (hunt-and-peck, getting going, solid everyday, fast, professional). Every finished test saves itself to your ledger automatically.
- **Your ledger** — best WPM, average of your last 5, a bar chart of the last 10 tests, a goal WPM with progress bar, full history list, copy-summary, remove-samples and a two-tap erase-all. Three clearly-labelled sample results are seeded so the ledger is not empty on first visit; remove them any time.
- **Weak-key heatmap** — a QWERTY keyboard that warms up where you miss. Your top three weakest keys are named, and one button generates a drill passage stuffed with those letters.
- **Six lessons** — Home row, Top row, Bottom row, Numbers, Punctuation and Speed bursts. Each loads a focused drill into the same test engine; finish at 90% accuracy or better to earn the Done mark.
- **Finger guide** — which finger owns which keys, in plain words.
- **Your own text** — paste any text (up to 600 characters, sanitised) and it becomes the passage.
- **Guides** — posture, accuracy first, home row, rhythm, breaks/eyes, and how WPM is counted.
- A cinematic intro (tap to skip, quick on return visits) and a dismissible 3-step onboarding tour on first visit.

## How WPM is counted

One "word" is counted as **5 characters**, spaces included — the standard everywhere, so your number compares fairly with any other typing test.

- **Net WPM** = (correct characters / 5) / (seconds / 60) — only correct letters count.
- **Raw WPM** = (all typed characters / 5) / (seconds / 60) — speed before mistakes are removed.
- **Accuracy** = correct / (correct + wrong) typed characters, as a percentage.

Worked example: 150 correct characters in 60 seconds
= (150 / 5) / (60 / 60) = 30 / 1 = **30 WPM**.

Another: 75 correct characters in 30 seconds = (75 / 5) / 0.5 = **30 WPM** — same speed, half the time.

## Run locally

No build step. Clone or download, then either open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Fonts load from Google Fonts; everything else is local. If the two photos are missing, the page hides them gracefully and still works.

## Privacy

There is no account, no server and no analytics. Your history, weak keys, lesson marks, goal and preferences are stored only in your browser under the localStorage key `typekit_v1`. Custom text you paste never leaves the device. Use **Erase all data** in the ledger (two taps, so it cannot happen by accident) to delete everything.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app — markup, styles and logic in one file |
| `typekit-hero.webp` | Hero photo (typewriter desk), slow Ken Burns drift |
| `typekit-flatlay.webp` | Flat-lay photo band |
| `favicon.svg` | Keycap favicon |
| `404.html` | Friendly not-found page |
| `robots.txt` / `sitemap.xml` | Crawler basics |
| `qa-test.js` | jsdom QA suite (93 assertions) |
| `CHANGELOG.md` | Version history |
| `MANIFEST.txt` | File inventory |
| `LICENSE` | MIT |

## QA

```bash
node qa-test.js   # needs jsdom; 93 assertions, zero uncaught JS errors
```

The suite covers intro skip, mode/category switching, correct/wrong/backspace typing, the finish path, exact WPM maths (150 correct in 60s = 30 WPM), accuracy, auto-saved results, history/best/average, goal progress, weak keys and drill generation, lessons and Done marks, custom text sanitising/capping, copy fallback, two-tap erase, coach dismissal, localStorage shape, no-emoji and image references.

## License

MIT — see `LICENSE`. Built by Abhiram Unni.

Accessibility note: TypeKit keeps focus visible and works with keyboard navigation throughout the typing flow.

Privacy note: no account or analytics — your typing history stays in your own browser.

localStorage note: clearing site data resets your ledger, weak keys and lesson progress.

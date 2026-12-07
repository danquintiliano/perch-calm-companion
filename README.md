<div align="center">

<img src="assets/favicon.svg" width="72" alt="Perch logo">

# Perch · A calm companion for your day

**Your day as one long branch, with a paper crane hopping along it.**

[**▶ Try the live demo**](https://danquintiliano.github.io/perch-calm-companion/) · [Screenshots](#screenshots) · [How AI built it](#how-ai-built-it)

![Shelf](https://img.shields.io/badge/shelf-Personal_tools-ffd98a?style=flat-square)
![Stack](https://img.shields.io/badge/stack-HTML_·_CSS_·_vanilla_JS_·_SVG-3fd0c9?style=flat-square)
![Dependencies](https://img.shields.io/badge/dependencies-0-3ddc97?style=flat-square)
![Data](https://img.shields.io/badge/data-local_only-ffb547?style=flat-square)
![License](https://img.shields.io/badge/license-all_rights_reserved-lightgrey?style=flat-square)

<img src="media/demo.gif" width="720" alt="Perch demo">

</div>

> **Portfolio demo.** Everything you see is invented sample content. Your changes are saved only in this browser, and the page makes no network calls.

Today is drawn as a branch across the sky. Plans hang from it as paper tags, and an origami crane sits at "now" and leaves you one gentle note at a time. Reminders live in your pocket as paper slips.

## Why

Busy dashboards make a calm day feel loud. Perch shows one thing at a time and never acts without a tap.

## What it does

| | Feature | Details |
|---|---|---|
| 🌿 | **The day branch** | Tags hang at their time on the branch. Past ones fade, the next one glows. |
| 🕊 | **Paper crane** | Sits at the current time, follows your pointer, blinks, breathes, and flaps when everything is done. |
| 📝 | **One note at a time** | Got it, Later, or Quiet for 30 minutes, when the crane tucks its head and sleeps. |
| 🧾 | **Pocket slips** | Tick off reminders or add a new slip. |
| 🌅 | **Sky by time of day** | Morning, afternoon, evening and night skies, with stars after dark. |
| 🎯 | **Focus** | Dims everything except the branch and the next thing. |

**Keyboard:** Tab through the note and slips · `Enter` to act

## Its own design

A soft gradient sky that follows your clock, a wooden branch, paper tags and a taped note in a book serif. Loosely inspired by a calm desktop companion concept, made into its own thing.

Every app in this portfolio gets its own layout, type and interaction for its purpose. None of them share a template.

## Screenshots

| Desktop | Phone |
|---|---|
| <img src="media/screenshots/desktop.png" alt="Perch on desktop" width="560"> | <img src="media/screenshots/mobile.png" alt="Perch on a phone" width="220"> |

## How AI built it

I designed and directed this project with an AI agent team:

1. **Brief.** I wrote the concept, the feel I wanted and the rules (own design, invented data, no network calls).
2. **Build.** A builder agent wrote the static HTML, CSS and vanilla JavaScript, with no frameworks and no dependencies.
3. **Self-check.** Automated browser runs at desktop, tablet and phone widths checked for console errors, layout overflow and outside requests.
4. **Real-user QA.** A separate tester agent used it like a first-time visitor and sent back fixes before publishing.
5. **Privacy pass.** A scan made sure no personal details ended up in the code, text or images.

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## License

All rights reserved. See [LICENSE](LICENSE). Shared to show my work; please don't reuse the code or design without asking.

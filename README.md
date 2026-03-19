# Custom AI Agent Builder — UI

A fully working frontend for a no-code AI agent builder platform.
Built with pure HTML, CSS, and vanilla JavaScript. No frameworks, no build tools.

---

## How to open

1. Unzip / open the folder in VS Code
2. Double-click `index.html` — opens directly in any browser
3. Or use the **Live Server** VS Code extension for auto-reload:
   - Install "Live Server" by Ritwick Dey
   - Right-click `index.html` → **Open with Live Server**

---

## Project structure

```
ai-agent-builder/
│
├── index.html              ← Main file — all 5 pages assembled here
│
├── css/
│   └── style.css           ← All styles + light/dark theme variables
│
├── js/
│   ├── app.js              ← Navigation, theme toggle, shared logic
│   └── icons.js            ← SVG icon strings (reference / reuse)
│
└── pages/                  ← Individual page fragments (for reference)
    ├── login.html
    ├── builder.html
    ├── agent-card.html
    ├── dashboard.html
    └── marketplace.html
```

> **Note:** The `pages/` folder contains standalone HTML fragments for reference.
> The working app is entirely in `index.html` + `css/style.css` + `js/app.js`.

---

## Pages

| Page | ID | Description |
|------|----|-------------|
| Login | `page-login` | Google auth + email sign in / sign up |
| Builder | `page-builder` | NL prompt → auto-generated agent steps |
| Agent Card | `page-agent-card` | Deployed agent detail, stats, tools, memory |
| Dashboard | `page-dashboard` | All agents overview + stats |
| Marketplace | `page-marketplace` | Pre-built templates by team |

---

## Theme

Toggle light ↔ dark using the moon/sun icon in the top-right of every page.

- **Light:** soft gray `#eceef1` background, white cards
- **Dark:** deep navy `#0f1117` background, blue CTA buttons

All colours are CSS variables in `css/style.css` under `:root` and `body.dark`.

---

## Customisation

- **Colours:** Edit CSS variables at the top of `css/style.css`
- **Add a page:** Copy a page block in `index.html`, give it a new `id`, add a nav button
- **Logo:** Replace the SVG `<rect>` grid in the `.logo-mark` elements
- **Fonts:** Change the Google Fonts import in `css/style.css`

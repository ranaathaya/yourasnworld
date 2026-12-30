# YOUR ASN WORLD

**Your Future. Your World.**  
A career-discovery and simulation experience for Indonesian public-service professions.

## Project status

Early foundation — v0.1.0.

The first world is **Badan Pusat Statistik (BPS)**. Other institutions are intentionally staged for later development, one institution at a time.

## Product principles

1. **Official information first.** Job descriptions and formation details must be checked against the relevant SSCASN BKN entry and the official institution announcement for the selected recruitment period.
2. **No invented official text.** The field `sscasn_job_description` stays empty until the exact source wording has been checked.
3. **Separate facts from simulation.** Official job information and game-designed missions are displayed in separate sections.
4. **One institution at a time.** Build and verify one institutional world before expanding the catalogue.
5. **Educational simulation.** Gameplay is an illustrative learning experience, not operational instruction or a substitute for official training.

## Current foundation

- Landing page with project identity and institution selection.
- BPS as the first active institution.
- Initial profession catalogue: Statistisi Ahli Pertama and Pranata Komputer Ahli Pertama.
- Structured JSON for institutions and professions.
- Modal preview for BPS professions.
- Responsive layout for desktop and mobile.

## Repository structure

```text
yourasnworld/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── data/
│   ├── institutions.json
│   └── professions.json
└── README.md
```

## Run locally

Open `index.html` in a modern browser. The current foundation uses plain HTML, CSS, and JavaScript; no build step is required. Google Fonts are loaded from a CDN.

## Publish with GitHub Pages

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`.
4. Save and wait for GitHub Pages to publish.

The public site will be available at:

`https://ranaathaya.github.io/yourasnworld/`

## Data verification checklist

Before marking any profession as source-verified:

- [ ] Confirm the exact recruitment period/year.
- [ ] Open the relevant SSCASN position detail.
- [ ] Capture the exact displayed job-description wording.
- [ ] Verify formation count and education against the official institution announcement.
- [ ] Record the source URL and date checked.
- [ ] Keep official wording separate from gameplay concepts.

## Next development

1. Verify and populate BPS profession data.
2. Add profession detail pages.
3. Build the first interactive 3D BPS environment.
4. Add NPC dialogue and introductory missions based on verified role information.
5. Add the next institution only after the BPS foundation is stable.

---

This is an independent educational prototype and is not affiliated with or endorsed by BKN, SSCASN, BPS, or any government institution.
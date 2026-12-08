# Editorial Personal Portfolio

A responsive personal portfolio built with semantic HTML5, Tailwind CSS, and modular vanilla JavaScript. It runs directly in a browser without a Node.js build step.

## Design System

- **Themes:** High-contrast light (`#F8FAFC`, `#0F172A`, royal blue `#1D4ED8`) and dark (`#07090F`, `#FFFFFF`, electric cyan `#00E5FF` / indigo `#6366F1`)
- **Typography:** `Instrument Serif` for headings and `Inter` for body text
- **Navigation:** Focused section tabs by default, keyboard left/right and previous/next controls, plus a View All (Scroll) mode
- **Sections:** Hero, About, Skills, Filterable Projects, Experience Timeline, Certifications, and Contact (with Copy-to-Clipboard)
- **Theme:** Light/dark toggle saved in local storage and initialized from the system preference on first visit

## Project Structure

```text
editorial-portfolio/
├── index.html           # Semantic HTML5 shell & Tailwind theme tokens
├── styles/
│   └── main.css         # Custom editorial variables, scroll-spy & reveal transitions
├── data/
│   └── portfolio.js     # Single source of truth for all portfolio content
├── scripts/
│   ├── render.js        # Modular section renderers & HTML escaping
│   └── main.js          # Section navigation, theme, clipboard & observers
└── README.md
```

## Customization

Edit `data/portfolio.js` to customize the portfolio:
- `profile` & `navigation`
- `profile.photo` and `profile.photoAlt` for the Home portrait
- `hero` headline, subtitle, CTAs, and highlights
- `about` bio paragraphs and snapshot facts
- `skills` across the four categories (`Languages`, `Data & Databases`, `Web Development`, `DevOps & Tools`)
- `projects` categories and project cards (currently empty; section title remains visible)
- `experience` timeline entries (currently empty; section title remains visible)
- `certifications` list
- `contact` email, LinkedIn, and GitHub links

## Preview Locally

Open `index.html` directly in your browser, or serve it with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The Home portrait is stored at `images/professionalphoto.jpg`; update `profile.photo` in
`data/portfolio.js` when replacing it.

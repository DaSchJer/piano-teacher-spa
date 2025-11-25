# Piano Teacher SPA

## Project Overview
This project is a Single Page Application (SPA) designed as a modern, engaging landing page for a piano teacher. It features a responsive, visually rich design and supports multiple languages (English, Hebrew, and Russian). The application is built using standard web technologies without complex build tools.

## Technology Stack
*   **HTML5:** Semantic markup structure.
*   **CSS3:** Custom styling (`css/style.css`) with CSS Variables for theming, CSS Grid/Flexbox for layout, and **Bootstrap 5** for core responsiveness.
*   **JavaScript (ES6):** Vanilla JavaScript (`js/app.js`) manages state, language switching, and dynamic DOM rendering.
*   **External Libraries:**
    *   Bootstrap 5 (CSS/JS)
    *   FontAwesome 6 (Icons)
    *   Google Fonts (Playfair Display, Lato)

## Architecture & Logic
The application uses a simple state-based rendering approach:
1.  **State:** A `currentLang` variable holds the currently selected language code ('en', 'he', 'ru').
2.  **Content Store:** A `content` object in `js/app.js` holds all localized strings, structured by section (Hero, Features, About, Contact).
3.  **Rendering:** The `render()` function clears the `#app` container and injects the complete HTML structure based on the current state. It also updates the `dir` attribute on the `<html>` tag to support RTL (Right-to-Left) for Hebrew.

## Directory Structure
```
/
├── index.html          # Main entry point; loads libraries, fonts, and scripts.
├── GEMINI.md           # Project documentation and context.
├── css/
│   └── style.css       # Custom styles (Theme, Hero, Animations).
├── js/
│   └── app.js          # Main logic: content data, rendering engine.
└── assets/
    └── images/         # Static image assets (e.g., profile.svg).
```

## Design System
*   **Colors:**
    *   Primary: Slate 800 (`#1e293b`)
    *   Accent: Gold (`#d4af37`)
    *   Background: Off-White (`#f8fafc`)
*   **Typography:**
    *   Headings: `Playfair Display` (Serif)
    *   Body: `Lato` (Sans-serif)

## Usage & Development

### Running the Project
Since this is a static site, no build process is required. You can run it by:
1.  Opening `index.html` directly in a web browser.
2.  Using a local static file server:
    *   `npx http-server .`
    *   `python -m http.server`

### Adding a New Language
To add support for a new language:
1.  Open `js/app.js`.
2.  Add a new key to the `content` object with the translated strings structure.
3.  Add a corresponding link to the Navbar in `index.html`.
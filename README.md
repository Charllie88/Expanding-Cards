# Expanding Cards

A responsive landscape gallery built with vanilla HTML, CSS, and JavaScript. Select a panel to expand it and reveal its title.

## Features

- Five landscape panels with an animated selected state.
- Native buttons support mouse, keyboard, and assistive-technology interaction.
- The selected panel exposes its state with `aria-pressed`.
- Layout adapts from a horizontal gallery on larger screens to a vertical gallery on smaller screens.
- Motion is reduced when the operating system requests reduced motion.
- Landscape images are loaded from Unsplash and require an internet connection.

## Run locally

No package manager, build step, or additional dependencies are required. Clone or download this repository and open `index.html` in a browser. To serve it locally, use any static file server from the project directory.

## Project files

- `index.html` - Semantic page structure and landscape panel content.
- `style.css` - Visual styles, responsive breakpoints, focus states, and motion preferences.
- `script.js` - Updates the expanded panel and its accessible selected state.

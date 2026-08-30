# Snake

A tiny classic Snake game built with plain HTML, CSS, and JavaScript (no build tools, no dependencies).

## Play

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
npx serve .
```

## Controls

- Arrow keys — move
- Space — restart after game over

## Tests

The movement and collision logic in `script.js` is written as small pure
functions so it can be tested without a game running. Open
`tests/collision.test.html` in a browser to run them; results are listed
on the page and summarized in the tab title.

## Project structure

- `index.html` — page markup
- `style.css` — styling
- `script.js` — game logic and rendering
- `tests/collision.test.html` — unit tests for the collision/movement logic

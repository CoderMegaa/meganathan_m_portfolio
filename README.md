# Meganathan M | Portfolio

Personal portfolio built with HTML, CSS, Bootstrap 5 and JavaScript. No build step: open `index.html` in a browser.

## Where to edit

| What | File |
|---|---|
| Home page text and technology logos | `index.html` |
| Solution details pages | `js/solutions.js` |
| Details page layout | `solution.html` |
| Colours, fonts and styling | `css/style.css` (colours and fonts are at the top) |
| Animations, menu, scroll line and contact form | `js/main.js` |
| Resume download | replace `assets/Meganathan_M_Resume.pdf`, keeping the same name |

Each solution opens at `solution.html?s=<id>`. In `js/solutions.js`, entries marked `type: "service"` are shown as services on offer rather than past experience.

Each technology appears twice in `index.html` so the moving rows can repeat without a gap. Change both copies.

The contact form opens the visitor's email app, because GitHub Pages has no server to send mail. Visitors who ask their device for less motion see the site without animations.

## Publish on GitHub Pages

1. Push these files to a public GitHub repository, with `index.html` at the top level.
2. In the repository, open **Settings > Pages**.
3. Choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

If the site address is not `codermegaa.github.io/portfolio_meganathan_m`, update the `og:image` address near the top of `index.html` and `solution.html` so link previews show the image.

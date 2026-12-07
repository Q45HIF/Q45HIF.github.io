# Kashif Mahmood — Portfolio

Live at https://Q45HIF.github.io

## What's where

```
index.html          forwards visitors to the design being shown (pixel by default)
content.js          ALL your content: text, projects, video links, thumbnails, socials
files/resume.pdf    résumé used by the "Resume" button
files/thumbnails/   project thumbnails and screenshots
portfolio-pixel/    pixel-art design   (also live at /portfolio-pixel/)
portfolio-modern/   clean modern design (also live at /portfolio-modern/)
```

## Updating content (videos, thumbnails, text)

Edit **content.js** only. Both designs read from it.

In a project:

```js
image: "files/thumbnails/cricket.jpg",            // card thumbnail, 16:9
video: "https://youtu.be/XXXXXXXXXXX",             // YouTube (unlisted is fine)
gallery: ["files/thumbnails/cricket-1.jpg"],      // extra screenshots in the popup
demo: "https://play.google.com/store/apps/details?id=...", demoLabel: "Google Play",
```

Paths are written from the top of the site (`files/...`), not from the design folders.

## Switching which design shows

In the root `index.html`, change `portfolio-pixel/` to `portfolio-modern/` (3 places).

## Publishing

Commit and push to `main`. GitHub Pages updates in about a minute.

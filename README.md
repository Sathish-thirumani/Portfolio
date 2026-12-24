# Thirumani Sathish, QA Automation Engineer

My portfolio website: projects, internships and skills in QA automation, API testing and AI.

**Live:** https://sathish-thirumani.vercel.app

## What it does

- One cloud of about 78,000 points (42,000 on phones) forms the portrait, then turns into an app screen, an API response, a database and each project as you scroll
- Everything is black and white except one red point: the wrong record in the example booking, which it follows through every layer
- The points react to the mouse, and the resolution steps down by itself on slower machines
- With reduced motion, or without WebGL, the same content shows as a plain page with the photo

## Files

| File | Purpose |
|---|---|
| `index.html` | Page content |
| `styles.css` | Styles and layout |
| `scene.js` | The point cloud (plain WebGL2, no library) |
| `app.js` | Tabs, navigation and text animation |
| `sathish.avif` | Portrait |
| `fonts/` | Archivo (SIL Open Font License) |
| `vendor/` | GSAP 3.15.1, ScrollTrigger, SplitText and Lenis 1.3.32 |

## Run it

No build step. Run `python3 -m http.server` in this folder and open http://localhost:8000. Opening `index.html` directly shows the plain version, because browsers block reading the photo from a file.

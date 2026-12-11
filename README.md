# JSON-Driven Personal Portfolio Website

**Author:** Jhon Paul James S. Carmelotes
**Course:** IT 110 - Final Project
**Repository:** https://github.com/YOUR-USERNAME/carmelotes-jhonpauljames-portfolio  *(replace)*
**Live site:** https://YOUR-USERNAME.github.io/carmelotes-jhonpauljames-portfolio/  *(replace)*

## Description
A responsive personal portfolio whose content (profile, education, certifications, projects, skills, contact and social links) lives in `data/portfolio.json`. JavaScript fetches the file and builds the page, so new items appear without editing the HTML or rendering code.

## Technologies
HTML5, CSS3 (Flexbox, Grid, media queries), vanilla JavaScript, static JSON, GitHub Pages. No frameworks or libraries.

## Features
- `fetch()` + `response.ok` check + `response.json()` with try/catch
- Loading message and visible error message
- Dynamic rendering of 6 arrays: socialLinks, skills, education, certifications, projects, and project technologies
- Interactions: mobile menu, active nav on scroll, back-to-top, project filter, dark/light theme, contact form feedback
- Semantic HTML (header, nav, main, section, article, figure, footer), visible focus styles, alt text

## Structure
```
index.html  README.md
data/portfolio.json
css/style.css
js/script.js
images/ (profile.jpg, project1-3.jpg, dean-list.jpg)
```

## Data test
Add an object to the `projects` array in `data/portfolio.json` (title, description, image, technologies[], link), save, and refresh. The card appears automatically.

## Screenshots
Add `screenshots/desktop.png` and `screenshots/mobile.png` taken from the live site.

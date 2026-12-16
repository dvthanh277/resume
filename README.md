# Resume – Do Van Thanh

Personal resume website: https://dvthanh277.github.io/resume/

## Structure

```
index.html          Main page
thanks.html         Shown after the contact form is submitted (FormSubmit)
css/layout.scss     Source styles (edit this file)
css/layout.css      Compiled + minified output (do not edit by hand)
js/main.js          Menu, scroll spy, back-to-top, typing effect, AOS init
images/             Portraits (.webp used on the page, .png for social previews)
cv/                 Downloadable PDF CV
```

## Development

```bash
npm install
npm run dev     # compile SCSS, serve at http://localhost:3000 with live reload
npm run build   # compile + minify SCSS only
```

## Deploy

The site is served by GitHub Pages from the `master` branch. Run `npm run build`
and commit `css/layout.css` before pushing.

## Updating content

- Texts are in English (default) and Vietnamese. English is written in the
  HTML; both languages live in `js/i18n.js`. When you change a text, update it
  in `index.html` and in both `en` and `vi` in `js/i18n.js`
  (elements are linked by `data-i18n="key"`).
- Age and years of experience are calculated in `js/main.js`
  (`BIRTH_DATE`, `CAREER_START`).
- When replacing the CV, keep the file name
  `cv/Do_Van_Thanh_CV_Frontend_Developer.pdf` or update the link in `index.html`.
- To convert a new image to WebP: `cwebp -q 82 -resize 800 0 input.png -o output.webp`.

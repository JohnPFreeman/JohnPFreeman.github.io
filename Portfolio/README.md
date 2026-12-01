# John P. Freeman Portfolio

Plain HTML, CSS and a little JavaScript: no build step, no libraries. Open `index.html` or upload the folder as is.

```
index.html, MycoMyco.html, ...   one file per page
css/style.css                    all styling (colours and sizes are listed at the top)
js/site.js                       "More" menu, mobile menu, header colour on scroll
Home/, Mob Boss Maids/           images
```

## Common edits
- **Change text:** edit the paragraph in the page's HTML file.
- **Change colours / sizes:** edit the `:root { ... }` block at the top of `css/style.css`.
- **Banner darkness (home page):** `.section--banner::before { opacity }` in `css/style.css`.
- **Add a game page:** copy `Firefly Forest.html`, change the title, the nav `aria-current`, and the
  `<iframe src>`. Add a `<li class="site-nav__item">` for it to the nav list in **every** page
  (the nav is repeated in each file, so a find-and-replace works well), then add a card to `index.html`.
- **Project cards (home page):** each is a `<section class="section">` with two `.col`s (image + text).
  `--span` is the column width out of 12 on desktop; the `.spacer` divs set the gaps between projects.
- **Search engines:** every page has `<meta name="robots" content="noindex">` (carried over from Google Sites).
  Delete that line to let search engines index the site.

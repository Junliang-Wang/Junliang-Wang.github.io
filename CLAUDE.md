# junliangwang.com

Start with `PLAN.md`: decisions, steps and what is waiting on the owner. Update it when a step finishes or a decision changes.

Personal site: essays, CV, reading lists. Jekyll on free GitHub Pages; pushing to `main` publishes to https://www.junliangwang.com.

This repo is public. Keep only technical instructions here. Goals, voice, drafts and anything personal live in a private context file loaded through `CLAUDE.local.md` (gitignored). If that file is missing, ask the owner instead of guessing.

## Run it

- Preview: `bin/serve` then open http://127.0.0.1:4102 (or the `site` entry in `.claude/launch.json`).
- Build check: `bin/serve build`.
- Ruby 3.3 from Homebrew (`brew install ruby@3.3`), matching the GitHub Pages build. Do not use the macOS system Ruby (2.6) or Homebrew's default Ruby (too new for the pinned gems).

## Rules

- `main` is production. Work on a branch; never push to `main` or change the Pages settings without the owner's yes.
- GitHub Pages builds with the `github-pages` gem (Jekyll 3.10, whitelisted plugins only). No custom plugins; anything extra runs locally before commit.
- Keep existing URLs working (post permalinks, `/cv/`, `/books/`, `/milestones/`, `/nanofab/`).
- Images: originals stay outside the repo; only compressed web versions are committed under `assets/images/`.
- No real personal data beyond what is already published on the site.

## Design rules

- Neutrals do most of the work, slightly tinted toward the accent. Photos bring the colour.
- One accent, on about 2-5% of the screen: links, the selected state, focus. No large coloured areas.
- Soft but readable: no pure black on white; text contrast at least 4.5:1.
- Every post has an image. Keep the introduction on the landing page short.
- Stories, CV and other text pages keep the owner's original style (`.prose` in `_includes/site.css`): title and subtitle on the cover picture, centred chapter titles, italic quotes, 15px corners, tight lists, lines between sections, rounded CV buttons. Do not restyle it unless asked; it is exempt from the size list below.
- At most two font families. Sizes 12/14/16/20/24/32, nothing important below 14px. Spacing 4/8/12/16/24/32/48/64.
- Behaviour stays conventional: no pop-ups, no decorative animation. Touch targets at least 44px on phones.
- Check every page at desktop and phone width before showing it.

## Working with the owner

- The owner does not code. Use plain words, short answers with reasons, and show previews.
- Show a mockup before a visual change, and offer few options with one recommendation.
- Do not add paid services or cookie-based tracking.

## Layout

- `_posts/`: essays. Front matter: `title`, `date`, `excerpt`, `topic` (ideas, adventures, science or others; everything else, including books, is others), `image` (feed and share picture), and optionally `heading` (shorter title on the page), `subtitle`, `cover`, `cover_alt`, `cover_caption`, `pinned`, `search_title` (the whole title for search results and the browser tab, at most about 60 characters, only when the normal title does not say what the page is about; ask the owner before changing one).
- Pinned stories: `pinned: 1` is the large one on the landing page, 2 and 3 sit beside it. Keep it at three.
- New photos: originals stay outside the repo and are only read. `bin/images setup FOLDER` once per computer says where they are (kept in `.git/config`, never in a file here). `bin/images add STORY` makes the clean copies (WebP, max 1600 px, no metadata, smaller copies of 480, 800 and 1200 px) and prints the `<img>` lines to paste. `bin/images thumb SOURCE POST-SLUG` makes the feed picture.
- Write a plain `<img src="...">`: `_includes/content.html` adds the size, the smaller copies and a tiny blurred preview by itself, from `_data/images.yml` (generated; do not edit). A browser takes the smallest copy that is sharp on its screen.
- Photo check: `bin/hooks` runs `bin/images check` before every commit and push, and stops originals, videos and hidden information. `bin/serve` and `bin/images add` turn it on; in a fresh clone run `git config core.hooksPath bin/hooks` first. Never bypass it.
- The check cannot see what is in the picture: look at each new photo for faces, addresses, badges or screens and ask the owner before publishing.
- `index.markdown`: headline and highlights. All stories are on this page; there is no separate stories page. Profile links are in `_config.yml`.
- Menu tabs: a page with `nav: true` appears in the menu (`nav_title` for a shorter name).
- `a0_research.markdown` and `a2_cv.markdown`: research and CV, fed by `_data/publications.yml` and `_data/cv.yml`. `bin/papers` lists new papers from ORCID.
- Never use `first`, `last` or `size` as a data field name: Liquid treats them as built-ins.
- `a3_books.markdown` + `_data/*_readings.csv`: reading lists. Three-star books appear under "My favorites" by themselves; for a new year, add it to `years` in the page.
- `_layouts/`, `_includes/`, `assets/js/`: own theme. The style is `_includes/site.css`, written into every page so that nothing waits for it; the heading font is in `assets/fonts/`. The minima theme is still named in `_config.yml` only because GitHub Pages would otherwise add its default one.
- Speed: `assets/js/ahead.js` loads the next stories while a page is read, and Chrome and Edge prepare a page when its link is pointed at (`speculationrules` in `_includes/head.html`). A script that counts or times something must wait for `prerenderingchange`, as `finished.js` does.
- `_mockups/`: design mockups, gitignored.
- `bin/visits [DAYS]`: visitor counts per page. Never print the API key or put it in a file.
- `bin/`: local tooling, excluded from the published site.

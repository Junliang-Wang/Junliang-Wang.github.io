# junliangwang.com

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

## Layout

- `_posts/`: essays (Markdown, front matter `title`, `date`, `excerpt`, `image`).
- `a2_cv.markdown`: CV. `a3_books.markdown` + `_data/*_readings.csv`: reading lists.
- `_layouts/`, `_includes/`, `_sass/`, `assets/css/`: theme (minima base plus custom styles).
- `bin/`: local tooling, excluded from the published site.

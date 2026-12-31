# Redesign plan

Checkpoint: 2026-12-30. The redesign is published on `main`. Work on a branch for new changes.

**Next step:** none until the owner chooses one. The photo gallery and other new features are on hold (owner, 2026-12-23).

## Decisions

| Topic | Decision | Why |
|---|---|---|
| Engine | Stay on Jekyll and free GitHub Pages; drop the minima theme for our own templates | Least to maintain; publishing stays the same |
| Astro | Not now. Reconsider if the site becomes mostly interactive tools that share data | Moving later is easy if content stays clean (see "Keep it portable") |
| Landing page | Short snapshot of who the owner is with key links, then a feed where every post has an image | New visitors understand quickly; images draw attention |
| Look | Calm neutrals, one accent, photos bring the colour. The first image-feed mockup was turned down: its large blue header was disliked | Owner's taste |
| Landing page direction | Mockup 1 (Gallery): clean header, icon plus text links, category filters, chosen (pinned) stories on top, the first one large | Owner's choice |
| Older stories | Swipe row on the landing page, newest first, with category filters (Ideas, Adventures, Science, Others). No separate stories page |
| Text style | Stories, CV and Milestones keep the original look: title on the cover picture, fonts, quotes, rounded corners, lines, CV buttons | Owner's choice: they styled every post and like it |
| Books | Three-star favorites first, then each year folded | The star explanations and long tables felt clunky |
| Visitor tracking | GoatCounter, free plan | No cookies, so no consent pop-up expected |
| Google searches | Google Search Console | Free, nothing added to pages |
| Comments | None for now, and no paid service. Readers reply by email instead (address in `_data/author.yml`) | The free option found, giscus, requires a GitHub account |
| Instagram | No link for now | Owner's choice (2026-12-22) |
| Photos | Originals stay in the owner's private folder; `bin/images add` makes clean copies in up to four sizes, and a check stops anything else before a commit or push | Privacy, and about a third of the weight on phones |
| Speed | Photos in four sizes, style and font served by the site itself, next stories loaded ahead with a limit (6 MB on computers, 1.5 MB on phones, nothing when the browser reports a slow or data-saving connection, which Safari never does) | A click shows the next story at once. A first visit is limited by the distance to the server, not by the site |
| Blurred previews | A 16 px version of each photo sits inside the page and fills its place until the photo arrives; no script, no fade | Owner's choice: feels faster, and the final picture stays the same |
| Papers | Link to Google Scholar; take data from ORCID and OpenAlex | Scholar has no official API |

## State

- **Live:** own templates, visitor counts, CV and papers, photo tool, search titles, loading ahead, blurred previews. How each one works is in `CLAUDE.md`.
- **Search Console:** verified, and `sitemap.xml` submitted 2026-12-22. The ownership file is `googled73e813c1cad7784.html`; keep it. The landing page also tells search engines which profiles are the owner's (`_includes/head.html`, from the links in `_config.yml`).
- **Papers:** `bin/papers` lists papers that are in ORCID but not on the site; the owner approves each one. No repository is promoted on the landing page (owner's choice).
- **On hold:** photo gallery, then small standalone HTML games.

Later: "Start here" chosen from the most-finished posts after about three months of data; Instagram sharing; PDF version of the CV.

## Waiting on the owner

- Say which fabrication yield is right: "above 90%" (CV), "almost 100%" (PhD story) or "100% for almost all" (`/nanofab/`).
- Confirm the pinned stories, post topics, introduction, and the plain-language sentences on `/research/`.

## Visitor counts

- **Where:** https://junliangwang.goatcounter.com (free plan, no cookies). The tag is in `_includes/head.html` in production builds only, so local previews are never counted. A page prepared in the background is counted only when it is really opened.
- **Read the counts:** `bin/visits` for the last 7 days, `bin/visits 30` for 30. It uses an API key that can read but not change anything, kept in the owner's macOS Keychain, never in this repo.
- **Finished stories:** when the end of a story appears on screen, at least 10 seconds after opening, `assets/js/finished.js` sends `finished/<address>` as an event. `bin/visits` shows it in its own column and leaves it out of the visit total. Use it for "Start here": opens show interest in the title, finishes show interest in the story.
- **New pages:** counted automatically, because every page uses the same head file.
- **One name per page:** the tag sends Jekyll's `page.url`, so `/cv/` and `/cv/index.html` count as one page. The 404 page sends the address that was tried, which reveals broken links.
- **Repeat visits:** the same visitor reloading a page is counted once within GoatCounter's session window.
- **Own visits:** open `https://www.junliangwang.com/#toggle-goatcounter` once in each browser to stop counting it; open it again to undo.
- **Limits:** visitors who block trackers or JavaScript are not counted. New visits can take a minute or so to appear.
- **Test visits:** all pages were opened once on the live site on 2026-12-22 to test the counts, `/gpt100/` was finished once, and `/research/` had one extra visit.

## Keep it portable

So that a later move to Astro stays cheap: posts are plain Markdown with front matter, lists live in `_data/`, games are standalone files, and URLs never change.

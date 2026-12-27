# Redesign plan

Checkpoint: 2026-12-22. The redesign (steps 1 to 4) is published on `main`. Work on a branch for new changes.

**Next step:** the photo gallery.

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
| Instagram | Later | Tracking comes first |
| Photos | Originals stay in the owner's private folder; `bin/images add` makes clean copies in up to four sizes, and a check stops anything else before a commit or push | Privacy, and about a third of the weight on phones |
| Speed | Photos in four sizes, style and font served by the site itself, next stories loaded ahead with a limit (6 MB on computers, 1.5 MB on phones, nothing when the browser reports a slow or data-saving connection, which Safari never does) | A click shows the next story at once. A first visit is limited by the distance to the server, not by the site |
| Blurred previews | A 16 px version of each photo sits inside the page and fills its place until the photo arrives; no script, no fade | Owner's choice: feels faster, and the final picture stays the same |
| Papers | Link to Google Scholar; take data from ORCID and OpenAlex | Scholar has no official API |

## Steps

1. **Foundation (built):** own layouts, `assets/css/site.css`, small scripts in `assets/js/`, `bin/images` for photos.
2. **Tracking (live):** see "Visitor counts" below. `sitemap.xml` is generated. The Search Console ownership file is `googled73e813c1cad7784.html`; keep it. Verified and `sitemap.xml` submitted 2026-12-22. The landing page also tells search engines which profiles are the owner's (`_includes/head.html`, from the links in `_config.yml`).
3. **Posts (built):** one template, title and cover come from the front matter, every post has a topic. Post addresses are unchanged.
4. **CV and papers (built):** `_data/publications.yml` feeds `/research/` and `/cv/`; `_data/cv.yml` holds work and education. `bin/papers` lists papers that are in ORCID but not on the site; the owner approves each one. No repository is promoted on the landing page (owner's choice).
5. **Photo tool (published 2026-12-22):** see `bin/images`. Tested on the owner's Mac with real photos and on the live site. To undo it, `git revert -m 1 10beb79` on `main`.
6. **Photos and extras:** gallery, then small standalone HTML games.
7. **Release (done 2026-12-22):** the owner approved replacing `main` with the redesign. "Enforce HTTPS" is on. Second release the same day: new introduction, reply by email, finished-story counts, page share cards.

Later: "Start here" chosen from the most-finished posts after about three months of data; Instagram sharing; PDF version of the CV.

## Waiting on the owner

- Say which fabrication yield is right: "above 90%" (CV), "almost 100%" (PhD story) or "100% for almost all" (`/nanofab/`).
- Confirm the pinned stories, post topics, introduction, and the plain-language sentences on `/research/`.
- Give the Instagram address (`instagram_url` in `_config.yml`; the link stays hidden until then).

## Visitor counts

- **Where:** https://junliangwang.goatcounter.com (free plan, no cookies). The tag is in `_includes/head.html` in production builds only, so local previews are never counted. A page prepared in the background is counted only when it is really opened.
- **Read the counts:** `bin/visits` for the last 7 days, `bin/visits 30` for 30. It uses an API key that can read but not change anything, kept in the owner's macOS Keychain, never in this repo.
- **Finished stories:** when the end of a story appears on screen, at least 10 seconds after opening, `assets/js/finished.js` sends `finished/<address>` as an event. `bin/visits` shows it in its own column and leaves it out of the visit total. Use it for "Start here": opens show interest in the title, finishes show interest in the story.
- **New pages:** counted automatically, because every page uses the same head file.
- **One name per page:** the tag sends Jekyll's `page.url`, so `/cv/` and `/cv/index.html` count as one page. The 404 page sends the address that was tried, which reveals broken links.
- **Repeat visits:** the same visitor reloading a page is counted once within GoatCounter's session window.
- **Own visits:** open `https://www.junliangwang.com/#toggle-goatcounter` once in each browser to stop counting it; open it again to undo.
- **Limits:** visitors who block trackers or JavaScript are not counted. New visits can take a minute or so to appear.
- **Tested 2026-12-22 on the live site:** all 25 pages and one missing page, each shown once in the dashboard. Those 26 visits are tests.
- **Finished stories tested 2026-12-22 on the live site:** reaching the end of `/gpt100/` twice was counted once; that finish is a test.
- **After release:** `/research/` (new page) was visited on the live site and counted on 2026-12-22; that visit is a test too.

## Keep it portable

So that a later move to Astro stays cheap: posts are plain Markdown with front matter, lists live in `_data/`, games are standalone files, and URLs never change.

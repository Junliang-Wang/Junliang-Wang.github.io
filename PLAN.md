# Redesign plan

Checkpoint: 2026-12-22. The redesign (steps 1 to 4) is published on `main`. Work on a branch for new changes.

**Next step:** finish and publish the photo tool on the owner's Mac (see "Handover: photo tool"). Then Search Console and the photo gallery.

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
| Photos | Originals stay in the owner's private folder; `bin/images add` makes clean copies in two sizes, and a check stops anything else before a commit or push | Privacy, and about a third of the weight on phones |
| Papers | Link to Google Scholar; take data from ORCID and OpenAlex | Scholar has no official API |

## Steps

1. **Foundation (built):** own layouts, `assets/css/site.css`, small scripts in `assets/js/`, `bin/images` for photos.
2. **Tracking (live):** see "Visitor counts" below. `sitemap.xml` is generated. Still to do: verify the site in Search Console.
3. **Posts (built):** one template, title and cover come from the front matter, every post has a topic. Post addresses are unchanged.
4. **CV and papers (built):** `_data/publications.yml` feeds `/research/` and `/cv/`; `_data/cv.yml` holds work and education. `bin/papers` lists papers that are in ORCID but not on the site; the owner approves each one. No repository is promoted on the landing page (owner's choice).
5. **Photo tool (built 2026-12-22, not yet published):** see `bin/images`.
6. **Photos and extras:** gallery, then small standalone HTML games.
7. **Release (done 2026-12-22):** the owner approved replacing `main` with the redesign. "Enforce HTTPS" is on. Second release the same day: new introduction, reply by email, finished-story counts, page share cards.

Later: "Start here" chosen from the most-finished posts after about three months of data; Instagram sharing; PDF version of the CV.

## Waiting on the owner

- Say yes to publishing the photo tool and phone versions.
- Say which fabrication yield is right: "above 90%" (CV), "almost 100%" (PhD story) or "100% for almost all" (`/nanofab/`).
- Confirm the pinned stories, post topics, introduction, and the plain-language sentences on `/research/`.
- Give the Instagram address (`instagram_url` in `_config.yml`; the link stays hidden until then).

## Handover: photo tool

Status 2026-12-22: built and tested in a cloud session, on branch `claude/great-cori-sqobux`. Not on `main`, so not live. `main` was at `c4567a5`. Remove this section once everything below is done.

**Tested in the cloud:** all 27 pages at two phone and two desktop sizes, against the version before; a story folder with JPEG, iPhone (HEIC) and PNG test photos; 12 bad files, all stopped at commit; a photo with GPS added and then deleted, stopped at push.

**Not tested:** macOS, the owner's real photo folder, and the live site with these changes.

**On the Mac, in this order:**

1. `git status` first. If there is unsaved work, stop and ask the owner. Then `git fetch origin` and `git switch claude/great-cori-sqobux`.
2. `python3 -m pip install pillow pillow-heif`. If Python refuses ("externally managed"), ask the owner before choosing another way; `bin/images` and the hooks use whichever `python3` comes first.
3. `bin/images setup FOLDER` with the private originals folder (its path is in the private context file, never here). This also turns on the photo check: `git config core.hooksPath` must answer `bin/hooks`.
4. `bin/images check` must end with "all clean".
5. Try one real story folder that has iPhone photos: `bin/images add STORY zz-test`. Expect upright photos with normal colours in `assets/images/posts/zz-test/`, and unchanged originals. If a photo cannot be read, OneDrive may not have downloaded it yet. Then delete `assets/images/posts/zz-test/` and run `bin/images`, which removes its phone versions; `git status` must be clean.
6. Try the lock: `git add` a copy of an original and commit. It must be refused. Unstage and delete the copy.
7. `bin/serve`: show the owner the landing page and one story at phone and desktop width.
8. Ask the owner for a yes to publish. Then `git fetch origin`, merge the branch into `main` and push.
9. When GitHub Pages has finished, check on the live site: landing page, `/corsica/`, `/gpt100/`, `/cv/`, `/nanofab/`, and that phones load pictures from `/assets/images/phone/`.
10. Update this file: mark step 5 as published and remove this section.

**If the live site looks wrong:** `git revert` the merge on `main` and push. This restores the earlier pages without rewriting history.

## Visitor counts

- **Where:** https://junliangwang.goatcounter.com (free plan, no cookies). The tag is in `_includes/head.html` in production builds only, so local previews are never counted.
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

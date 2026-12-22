# Redesign plan

Checkpoint: 2026-12-22. Work happens on the `redesign` branch. Steps 1 and 3 are built on that branch and not published.

**Next step:** the owner tries the built site at http://127.0.0.1:4102 (`bin/serve`). Then step 4, CV and papers.

## Decisions

| Topic | Decision | Why |
|---|---|---|
| Engine | Stay on Jekyll and free GitHub Pages; drop the minima theme for our own templates | Least to maintain; publishing stays the same |
| Astro | Not now. Reconsider if the site becomes mostly interactive tools that share data | Moving later is easy if content stays clean (see "Keep it portable") |
| Landing page | Short snapshot of who the owner is with key links, then a feed where every post has an image | New visitors understand quickly; images draw attention |
| Look | Calm neutrals, one accent, photos bring the colour. The first image-feed mockup was turned down: its large blue header was disliked | Owner's taste |
| Landing page direction | Mockup 1 (Gallery): clean header, icon plus text links, category filters, chosen (pinned) stories on top, the first one large | Owner's choice |
| Older stories | Swipe row on the landing page, newest first, plus a full grid at `/stories/` | Owner chose swiping; the grid keeps old posts findable. Revisit if the row gets too long |
| Visitor tracking | GoatCounter, free plan | No cookies, so no consent pop-up expected |
| Google searches | Google Search Console | Free, nothing added to pages |
| Comments | None for now, and no paid service | The free option found, giscus, requires a GitHub account |
| Instagram | Later | Tracking comes first |
| Papers | Link to Google Scholar; take data from ORCID and OpenAlex | Scholar has no official API |

## Steps

1. **Foundation (built):** own layouts, `assets/css/site.css`, small scripts in `assets/js/`, `bin/images` for photos.
2. **Tracking:** GoatCounter (`junliangwang.goatcounter.com`) has been live on `main` since 2026-12-22 and is tested. It is in `_includes/head.html`, production builds only; keep it when the templates are replaced. Still to do: verify the site in Search Console and add a sitemap.
3. **Posts (built):** one template, title and cover come from the front matter, every post has a topic. Post addresses are unchanged.
4. **CV and papers:** `_data/cv.yml` and `_data/publications.yml` feed the pages. A monthly check proposes new papers; the owner approves them. Two 2025 *Nature Communications* papers in ORCID are missing from the CV: confirm before adding.
5. **Photos and extras:** gallery, then small standalone HTML games.
6. **Release:** owner reviews locally, confirm the GitHub Pages build, merge to `main` only on the owner's yes, then turn on "Enforce HTTPS".

Later: "Start here" chosen from the most-read posts after about three months of data; Instagram sharing; PDF version of the CV.

## Waiting on the owner

- Choose swipe or grid after trying mockup 4.
- Confirm the post categories and the one-line introduction.

## Keep it portable

So that a later move to Astro stays cheap: posts are plain Markdown with front matter, lists live in `_data/`, games are standalone files, and URLs never change.

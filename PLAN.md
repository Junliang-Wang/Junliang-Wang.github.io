# Redesign plan

Checkpoint: 2026-12-22. Work happens on the `redesign` branch. The new design is not built yet.

**Next step:** the owner tries `_mockups/mockup-4-playable.html` (local only, not in git) and chooses swipe or grid for "More stories". Then start step 1.

## Decisions

| Topic | Decision | Why |
|---|---|---|
| Engine | Stay on Jekyll and free GitHub Pages; drop the minima theme for our own templates | Least to maintain; publishing stays the same |
| Astro | Not now. Reconsider if the site becomes mostly interactive tools that share data | Moving later is easy if content stays clean (see "Keep it portable") |
| Landing page | Short snapshot of who the owner is with key links, then a feed where every post has an image | New visitors understand quickly; images draw attention |
| Look | Calm neutrals, one accent, photos bring the colour. The first image-feed mockup was turned down: its large blue header was disliked | Owner's taste |
| Landing page direction | Mockup 1 (Gallery): clean header, icon plus text links, category filters, latest story large on top | Owner's choice |
| Older stories | Open: swipe row or grid with "Show more". Recommended: swipe row on the landing page, full grid on a Stories page | Keeps the page short without hiding stories |
| Visitor tracking | GoatCounter, free plan | No cookies, so no consent pop-up expected |
| Google searches | Google Search Console | Free, nothing added to pages |
| Comments | None for now, and no paid service | The free option found, giscus, requires a GitHub account |
| Instagram | Later | Tracking comes first |
| Papers | Link to Google Scholar; take data from ORCID and OpenAlex | Scholar has no official API |

## Steps

1. **Foundation:** chosen design as own layouts and styles; correct `url` in `_config.yml` to `https://www.junliangwang.com`; image script (resize, WebP, strip all metadata) run over every existing image.
2. **Tracking:** GoatCounter (`junliangwang.goatcounter.com`) has been live on `main` since 2026-12-22 and is tested. It is in `_includes/head.html`, production builds only; keep it when the templates are replaced. Still to do: verify the site in Search Console and add a sitemap.
3. **Posts:** one template; remove hand-written cover and title HTML from the posts; add a category to each (adventures, ideas, science, books); check covers, alt text and dates.
4. **CV and papers:** `_data/cv.yml` and `_data/publications.yml` feed the pages. A monthly check proposes new papers; the owner approves them. Two 2025 *Nature Communications* papers in ORCID are missing from the CV: confirm before adding.
5. **Photos and extras:** gallery, then small standalone HTML games.
6. **Release:** owner reviews locally, confirm the GitHub Pages build, merge to `main` only on the owner's yes, then turn on "Enforce HTTPS".

Later: "Start here" chosen from the most-read posts after about three months of data; Instagram sharing; PDF version of the CV.

## Waiting on the owner

- Choose swipe or grid after trying mockup 4.
- Confirm the post categories and the one-line introduction.

## Keep it portable

So that a later move to Astro stays cheap: posts are plain Markdown with front matter, lists live in `_data/`, games are standalone files, and URLs never change.

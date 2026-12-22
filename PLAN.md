# Redesign plan

Checkpoint: 2026-12-22. Work happens on the `redesign` branch. Steps 1 to 4 are built on that branch and not published.

**Next step:** the owner confirms the decisions and says yes to publishing (step 6).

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
2. **Tracking:** GoatCounter (`junliangwang.goatcounter.com`) has been live on `main` since 2026-12-22 and is tested. It is in `_includes/head.html`, production builds only; keep it when the templates are replaced. `sitemap.xml` is generated. Still to do after release: verify the site in Search Console.
3. **Posts (built):** one template, title and cover come from the front matter, every post has a topic. Post addresses are unchanged.
4. **CV and papers (built):** `_data/publications.yml` feeds `/research/` and `/cv/`; `_data/cv.yml` holds work and education. `bin/papers` lists papers that are in ORCID but not on the site; the owner approves each one. No repository is promoted on the landing page (owner's choice).
5. **Photos and extras:** gallery, then small standalone HTML games.
6. **Release:** owner reviews locally, confirm the GitHub Pages build, merge to `main` only on the owner's yes, then turn on "Enforce HTTPS".

Later: "Start here" chosen from the most-read posts after about three months of data; Instagram sharing; PDF version of the CV.

## Waiting on the owner

- Say yes to publishing. When merging, keep the `redesign` version of `_includes/head.html`: both branches added the tracker, so Git reports a conflict there.
- Confirm the pinned stories, post topics, introduction, and the plain-language sentences on `/research/`.
- Give the Instagram address (`instagram_url` in `_config.yml`; the link stays hidden until then).

## Keep it portable

So that a later move to Astro stays cheap: posts are plain Markdown with front matter, lists live in `_data/`, games are standalone files, and URLs never change.

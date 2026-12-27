// Loads the stories a reader can open next while they read this page, so that a click shows them at once.
// Pages are only fetched, never run, so they are not counted as visits. There is a limit for each page view, and
// nothing is loaded when the browser reports a slow connection or data saving (Chrome and Edge do, Safari does not).
(() => {
  const net = navigator.connection;
  if (net && (net.saveData || /[23]g/.test(net.effectiveType))) return;
  const AT_ONCE = 6;
  let left = matchMedia('(max-width: 700px)').matches ? 1.5e6 : 6e6;
  let running = 0, leaving = false;
  const known = new Set(), pages = [], loading = new Map();

  const target = (a) => (a && a.origin === location.origin && a.pathname !== location.pathname
    && /(\/|\.html)$/.test(a.pathname) ? a.pathname : null);

  // A few files at a time, always for the first page in the list that still needs something.
  function next() {
    while (running < AT_ONCE && !leaving) {
      const page = pages.find((p) => p.todo.length && (left > 0 || p.wanted));
      if (!page) return;
      running += 1;
      page.todo.shift()().catch(() => {}).then(() => { running -= 1; next(); });
    }
  }

  // The page itself, then all its pictures. The browser keeps both for the ten minutes GitHub allows.
  function add(path) {
    known.add(path);
    const page = { path, todo: [] };
    page.todo.push(async () => {
      const answer = await fetch(path, { priority: 'low' });
      if (!answer.ok) return;
      const html = new DOMParser().parseFromString(await answer.text(), 'text/html');
      page.todo.push(...[...html.images].map((img) => () => picture(img, page)));
    });
    pages.push(page);
  }

  function picture(img, page) {
    return new Promise((done) => {
      const copy = new Image();
      loading.set(copy, { img, page }); // or the browser may drop it before it arrives
      copy.onload = copy.onerror = () => {
        loading.delete(copy);
        left -= performance.getEntriesByName(copy.currentSrc).at(-1)?.encodedBodySize || 0;
        done();
      };
      copy.fetchPriority = 'low';
      copy.sizes = img.sizes;
      copy.srcset = img.srcset;
      copy.src = img.getAttribute('src');
    });
  }

  // Pointing at a link is a clear sign: that page goes first.
  document.addEventListener('pointerover', (e) => {
    const path = e.pointerType === 'mouse' && target(e.target.closest?.('a'));
    if (!path) return;
    if (!known.has(path)) add(path);
    pages.forEach((p) => { p.wanted = p.path === path; });
    pages.sort((a, b) => b.wanted - a.wanted);
    next();
  }, { passive: true });

  // After a click the whole connection belongs to the page being opened.
  document.addEventListener('click', (e) => {
    const path = target(e.target.closest?.('a'));
    if (!path || e.ctrlKey || e.metaKey || e.shiftKey) return;
    leaving = true;
    for (const [copy, { img, page }] of loading) {
      if (page.path === path) continue;
      copy.srcset = '';
      copy.src = '';
      page.todo.unshift(() => picture(img, page)); // for when the reader comes back
    }
  });
  // Coming back with the back button continues where it stopped.
  addEventListener('pageshow', (e) => { if (e.persisted) { leaving = false; next(); } });

  // Otherwise wait until this page is complete, then take the stories on screen, one by one.
  const start = () => {
    const seen = new IntersectionObserver((all) => {
      for (const s of all) {
        if (!s.isIntersecting) continue;
        seen.unobserve(s.target);
        if (!known.has(target(s.target))) add(target(s.target));
      }
      next();
    });
    const links = [...document.querySelectorAll('main a'), ...document.querySelectorAll('nav a')]; // stories before the menu
    links.forEach((a) => { if (target(a)) seen.observe(a); });
  };
  const ready = () => setTimeout(start, 300);
  const begin = () => { if (document.readyState === 'complete') ready(); else addEventListener('load', ready); };
  if (document.prerendering) document.addEventListener('prerenderingchange', begin, { once: true }); else begin();
})();

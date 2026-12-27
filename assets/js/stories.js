// Landing page: category filter and the swipe row.
(() => {
  const $ = (s) => document.querySelector(s);
  const pins = $('#pins'), row = $('#row'), prev = $('#prev'), next = $('#next');
  const posts = [...document.querySelectorAll('.post')];
  const byDate = (a, b) => b.dataset.date - a.dataset.date;
  const byPin = (a, b) => (a.dataset.pin || 99) - (b.dataset.pin || 99) || byDate(a, b);

  function arrows() {
    prev.hidden = next.hidden = row.scrollWidth <= row.clientWidth + 8;
    prev.disabled = row.scrollLeft < 8;
    next.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 8;
  }

  // "All" shows the pinned stories on top. A category shows its own best one: pinned first, else latest.
  function show(topic) {
    const match = posts.filter((p) => topic === 'all' || p.dataset.topic === topic).sort(byPin);
    const top = topic === 'all' ? match.filter((p) => p.dataset.pin) : match.slice(0, 1);
    pins.replaceChildren(...top);
    // A story that moves to a larger place needs a sharper picture than the one it had.
    if (topic !== 'all') match.filter((p) => p === top[0] || p.dataset.pin).forEach((p) => {
      p.querySelector('img').sizes = '(max-width: 700px) 90vw, 740px';
    });
    row.replaceChildren(...match.filter((p) => !top.includes(p)).sort(byDate));
    row.scrollTo({ left: 0, behavior: 'instant' });
    arrows();
  }

  document.querySelectorAll('[data-filter]').forEach((b, _, all) => b.addEventListener('click', () => {
    all.forEach((x) => x.setAttribute('aria-pressed', x === b));
    show(b.dataset.filter);
  }));
  $('.filters').hidden = false;

  if (row) {
    const step = () => {
      const [a, b] = row.children;
      const card = b ? b.offsetLeft - a.offsetLeft : row.clientWidth;
      return Math.max(1, Math.floor(row.clientWidth / card) - 1) * card;
    };
    prev.addEventListener('click', () => row.scrollBy({ left: -step() }));
    next.addEventListener('click', () => row.scrollBy({ left: step() }));
    row.addEventListener('scroll', arrows, { passive: true });
    addEventListener('resize', arrows);
    arrows();
  }
})();

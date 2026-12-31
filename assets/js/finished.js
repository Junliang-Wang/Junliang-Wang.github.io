// Counts once, without cookies, when a reader reaches the end of a story.
// It starts looking after 10 seconds, so opening a short story does not count as finishing it.
(() => {
  const path = document.currentScript.dataset.path;
  const end = document.querySelector('.author');
  const watch = new IntersectionObserver((seen) => {
    if (!seen.some((s) => s.isIntersecting) || !window.goatcounter?.count) return;
    watch.disconnect();
    window.goatcounter.count({ path, event: true });
  });
  // A page prepared in the background starts its 10 seconds when the reader opens it.
  const start = () => setTimeout(() => watch.observe(end), 10000);
  if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true }); else start();
})();

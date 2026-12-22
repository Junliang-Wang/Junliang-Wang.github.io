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
  setTimeout(() => watch.observe(end), 10000);
})();

// Click a column title to sort a reading list; click again to reverse.
document.querySelectorAll('table.books').forEach((table) => {
  const heads = [...table.tHead.rows[0].cells];
  heads.forEach((th, i) => th.firstElementChild.addEventListener('click', () => {
    const down = th.ariaSort ? th.ariaSort === 'ascending' : i === 2;
    const value = (tr) => tr.cells[i].dataset.value || tr.cells[i].textContent.trim();
    const rows = [...table.tBodies[0].rows].sort((a, b) => value(a).localeCompare(value(b), 'en', { numeric: true }) * (down ? -1 : 1));
    heads.forEach((h) => { h.ariaSort = null; });
    th.ariaSort = down ? 'descending' : 'ascending';
    table.tBodies[0].append(...rows);
  }));
});

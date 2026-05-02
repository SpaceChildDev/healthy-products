document.addEventListener('DOMContentLoaded', () => {
  // Filter buttons on index page
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const show = filter === 'all'
          || card.dataset.category === filter
          || card.dataset.result === filter
          || card.dataset.brand === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // Score bar fill
  document.querySelectorAll('.score-bar').forEach(bar => {
    const pct = parseInt(bar.dataset.pct, 10) || 0;
    bar.style.width = pct + '%';
    if (pct >= 85) bar.style.background = 'var(--green)';
    else if (pct >= 70) bar.style.background = 'var(--yellow)';
    else if (pct >= 50) bar.style.background = 'var(--orange)';
    else bar.style.background = 'var(--red)';
  });
});

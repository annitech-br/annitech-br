/* Progressive enhancement: portfolio and navigation. */
(() => {
  const menu = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menu && nav) {
    menu.hidden = false;
    menu.addEventListener('click', () => {
      const expanded = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded','false'); }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded','false'); menu.focus(); }
    });
  }
  const filters = document.querySelector('#portfolio-filters');
  const search = document.querySelector('#product-search');
  const products = [...document.querySelectorAll('[data-product]')];
  const status = document.querySelector('#filter-status');
  let category = 'all';
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const update = () => {
    const query = normalize(search.value.trim());
    let count = 0;
    products.forEach(p => {
      const match = (category === 'all' || p.dataset.category.split(' ').includes(category)) && normalize(p.textContent).includes(query);
      p.hidden = !match;
      if (match) count++;
    });
    status.textContent = count === 0 ? 'Nenhum produto corresponde à busca.' : count + (count === 1 ? ' iniciativa encontrada' : ' iniciativas encontradas');
  };
  if (filters && search && status) {
    filters.hidden = false;
    filters.addEventListener('click', e => {
      const button = e.target.closest('button[data-filter]');
      if (!button) return;
      category = button.dataset.filter;
      filters.querySelectorAll('button[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(b === button)));
      update();
    });
    search.addEventListener('input',update);
    update();
  }
})();

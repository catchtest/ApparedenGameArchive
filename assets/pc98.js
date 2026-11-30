if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href]')) {
    const url = new URL(link.href);
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      link.href = url.href;
    }
  }
}

const search = document.querySelector('.archive-search');
if (search) {
  const itemSelector = ':is(.archive-links > li, .archive-dialogue li, .archive-gallery > figure, tbody > tr)';
  const items = [...document.querySelectorAll(itemSelector)].map(element => ({
    element, text: normalize(element.textContent), kind: element.dataset.kind,
  }));
  const groups = document.querySelectorAll('[data-filter-group]');
  const query = search.querySelector('[data-query]');
  const category = search.querySelector('[data-category]');

  function normalize(text) {
    return text.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  }

  function filter() {
    const term = normalize(query.value);
    const kind = category?.value || '';
    let count = 0;
    for (const item of items) {
      const matches = (!kind || kind === item.kind) && item.text.includes(term);
      item.element.hidden = !matches;
      count += Number(matches);
    }
    for (const group of groups) group.hidden = !group.querySelector(`${itemSelector}:not([hidden])`);
    document.querySelector('.archive-empty').hidden = count > 0;
  }

  search.hidden = false;
  query.addEventListener('input', filter);
  category?.addEventListener('change', filter);
}

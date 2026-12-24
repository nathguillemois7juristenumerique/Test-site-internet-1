const searchInput = document.querySelector('#search');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.text-card')];
const resultCount = document.querySelector('#result-count');
const noResults = document.querySelector('#no-results');
const resetFilters = document.querySelector('#reset-filters');
let activeFilter = 'all';

function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function updateCards() {
  const query = normalize(searchInput.value);
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesType = activeFilter === 'all' || card.dataset.type === activeFilter;
    const matchesQuery = normalize(card.textContent).includes(query);
    const isVisible = matchesType && matchesQuery;
    card.hidden = !isVisible;
    if (isVisible) {
      visibleCount += 1;
    }
  });

  const plural = visibleCount === 1 ? '' : 's';
  resultCount.textContent = `${visibleCount} texte${plural} affiché${plural}`;
  noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener('input', updateCards);

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    updateCards();
  });
});

resetFilters.addEventListener('click', () => {
  searchInput.value = '';
  activeFilter = 'all';
  filterButtons.forEach((item) => {
    const isActive = item.dataset.filter === 'all';
    item.classList.toggle('active', isActive);
    item.setAttribute('aria-pressed', String(isActive));
  });
  updateCards();
  searchInput.focus();
});

updateCards();

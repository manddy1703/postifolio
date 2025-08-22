// Menu responsivo
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const visible = getComputedStyle(navLinks).display !== 'none';
    navLinks.style.display = visible ? 'none' : 'flex';
  });
}

// Tema claro/escuro
const themeToggle = document.getElementById('themeToggle');
const applyTheme = (t) => {
  if (t === 'light') document.body.classList.add('theme--light');
  else document.body.classList.remove('theme--light');
  localStorage.setItem('you.theme', t);
};
const savedTheme = localStorage.getItem('you.theme') || 'dark';
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = document.body.classList.contains('theme--light') ? 'dark' : 'light';
    applyTheme(next);
  });
}

// Filtro por temporada (chips)
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.character');
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    const season = chip.dataset.season;
    cards.forEach(card => {
      if (season === 'all') {
        card.style.display = '';
      } else {
        const seasons = card.dataset.season.split(',');
        card.style.display = seasons.includes(season) ? '' : 'none';
      }
    });
  });
});

// Busca por nome
const search = document.getElementById('search');
if (search) {
  search.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    cards.forEach(card => {
      const name = card.dataset.name;
      card.style.opacity = name.includes(q) ? '1' : '0.25';
      card.style.filter = name.includes(q) ? 'none' : 'grayscale(40%)';
    });
  });
}

// Modais (saiba mais)
const modalMap = {
  joe: 'modal-joe',
  beck: 'modal-beck',
  love: 'modal-love',
  candace: 'modal-candace',
  forty: 'modal-forty',
  marienne: 'modal-marienne',
  kate: 'modal-kate',
  nadia: 'modal-nadia'
};

document.addEventListener('click', (ev) => {
  const openBtn = ev.target.closest('[data-modal]');
  const closeBtn = ev.target.closest('[data-close]');
  if (openBtn) {
    const key = openBtn.dataset.modal;
    const id = modalMap[key];
    const dlg = document.getElementById(id);
    if (dlg) dlg.showModal();
  }
  if (closeBtn) {
    const dlg = closeBtn.closest('dialog');
    if (dlg?.open) dlg.close();
  }
});

// Acessibilidade: fechar modal com ESC (dialog já faz), focar botão ao abrir
document.querySelectorAll('dialog').forEach(dlg => {
  dlg.addEventListener('close', () => {
    const id = dlg.id.replace('modal-', '');
    const btn = document.querySelector(`[data-modal="${id}"]`);
    btn?.focus();
  });
});

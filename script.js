document.documentElement.classList.add('js');
const nav = document.querySelector('#nav');
const toggle = document.querySelector('.nav-toggle');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.work-card')];
function filterWork(filter) {
  filters.forEach(button => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  let count = 0;
  cards.forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
    if (!card.hidden) count++;
  });
  document.querySelector('#filter-status').textContent = 'Showing ' + count + ' of ' + cards.length + ' work samples.';
}
filters.forEach(btn => btn.addEventListener('click', () => filterWork(btn.dataset.filter)));
function revealAnchor() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = document.getElementById(id);
  if (target && target.classList.contains('work-card') && target.hidden) {filterWork('all');target.scrollIntoView();}
}
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => {
  const target = document.getElementById(a.hash.slice(1));
  if (target && target.hidden && target.classList.contains('work-card')) filterWork('all');
}));
window.addEventListener('hashchange', revealAnchor);
revealAnchor();
const dialog = document.querySelector('#evidence-dialog');
const dialogImage = document.querySelector('#dialog-image');
let previousFocus = null;
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('.evidence').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previousFocus = link;
    const img = link.querySelector('img');
    dialogImage.src = link.href;
    dialogImage.alt = img.alt;
    document.querySelector('#dialog-caption').textContent = img.alt;
    document.querySelector('#dialog-original').href = link.href;
    dialog.showModal();
    document.querySelector('#dialog-close').focus();
  }));
  document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {if (event.target === dialog) dialog.close();});
  dialog.addEventListener('close', () => {if (previousFocus) previousFocus.focus();});
}

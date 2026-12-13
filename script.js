// Theme toggle (remembers choice)
const themeBtn = document.getElementById('theme');
const applyTheme = t => {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
};
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
applyTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeBtn.onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(t);
  try { localStorage.setItem('theme', t); } catch (e) {}
};

// Mobile menu
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => setMenu(!menu.classList.contains('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Contact form: opens the visitor's email app addressed to you
const MY_EMAIL = 'pranalikongari2004@gmail.com';
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`;
  location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
  document.getElementById('status').textContent = 'Opening your email app…';
  e.target.reset();
});
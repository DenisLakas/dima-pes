const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-theme');
  toggleButton.textContent = '☀️ Світла тема';
}

toggleButton.addEventListener('click', () => {
  body.classList.toggle('dark-theme');
  const isDark = body.classList.contains('dark-theme');
  toggleButton.textContent = isDark ? '☀️ Світла тема' : '🌙 Темна тема';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
const wikiBtn = document.getElementById('wiki-btn');
const modal = document.getElementById('wiki-modal');
const closeBtn = document.querySelector('.close');

wikiBtn.addEventListener('click', () => {
  modal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});
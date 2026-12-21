const btn = document.getElementById('cp');
const box = document.getElementById('em');
btn.addEventListener('click', async () => {
  box.select();
  try {
    await navigator.clipboard.writeText(box.value);
    btn.textContent = 'Copied';
  } catch (e) {
    btn.textContent = 'Press Ctrl+C';
  }
  setTimeout(() => (btn.textContent = 'Copy'), 2000);
});

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  });
});

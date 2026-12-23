const form = document.querySelector('#plans');
const result = document.querySelector('#plan-result');
const storageKey = 'missy-future-picks';
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  form.querySelectorAll('input[type="checkbox"]').forEach(input => { input.checked = saved.includes(input.value); });
} catch { localStorage.removeItem(storageKey); }
form.addEventListener('change', () => {
  const picks = [...form.querySelectorAll('input:checked')].map(input => input.value);
  localStorage.setItem(storageKey, JSON.stringify(picks));
  result.textContent = picks.length ? `${picks.length} idea${picks.length === 1 ? '' : 's'} saved on this device. No pressure — just possibilities for someday.` : 'Your picks are cleared. Choose any ideas that sound fun.';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const picks = [...form.querySelectorAll('input:checked')].map(input => input.value);
  result.textContent = picks.length ? `Saved on this device: ${picks.join(', ')}. No pressure — just ideas for someday.` : 'Pick any idea that sounds fun, or leave them all clear.';
});

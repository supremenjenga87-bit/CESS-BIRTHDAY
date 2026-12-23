const music = document.querySelector('#background-song');
const musicToggle = document.querySelector('#music-toggle');
if (music && musicToggle) {
  musicToggle.addEventListener('click', async () => {
    if (music.paused) {
      try { await music.play(); musicToggle.setAttribute('aria-pressed', 'true'); musicToggle.querySelector('span').textContent = 'Pause music'; }
      catch { musicToggle.querySelector('span').textContent = 'Song unavailable'; }
    } else { music.pause(); musicToggle.setAttribute('aria-pressed', 'false'); musicToggle.querySelector('span').textContent = 'Play a song ♫'; }
  });
  musicToggle.querySelector('span').textContent = music.paused ? 'Play a song ♫' : 'Pause music';
  music.addEventListener('error', () => { musicToggle.querySelector('span').textContent = 'Song unavailable'; });
}

const lightbox = document.querySelector('#lightbox');
if (lightbox) {
  const expanded = lightbox.querySelector('img');
  document.querySelectorAll('[data-image]').forEach((button) => button.addEventListener('click', () => {
    expanded.src = button.dataset.image;
    expanded.alt = button.querySelector('img').alt;
    lightbox.showModal();
  }));
  lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
}

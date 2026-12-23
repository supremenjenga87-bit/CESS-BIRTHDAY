const lightbox = document.querySelector('#lightbox');
if (lightbox) {
  const expanded = lightbox.querySelector('img');
  const photos = [...document.querySelectorAll('[data-image]')];
  let current = 0;
  const controls = document.createElement('div'); controls.className = 'lightbox-controls';
  controls.innerHTML = '<button type="button" data-prev aria-label="Previous photo">← Previous</button><button type="button" data-next aria-label="Next photo">Next →</button>';
  lightbox.append(controls);
  const show = index => { current = (index + photos.length) % photos.length; expanded.src = photos[current].dataset.image; expanded.alt = photos[current].querySelector('img')?.alt || `Memory ${current + 1}`; };
  photos.forEach((button, index) => button.addEventListener('click', () => { show(index); lightbox.showModal(); }));
  controls.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  controls.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', event => { if (event.key === 'ArrowLeft') show(current - 1); if (event.key === 'ArrowRight') show(current + 1); });
}

const openGift = document.querySelector('#open-gift');
const gift = document.querySelector('#gift');
const reveal = document.querySelector('#reveal');
const playConfetti = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 24; i++) {
    const bit = document.createElement('i'); bit.className = 'confetti';
    bit.style.left = `${Math.random() * 100}vw`; bit.style.setProperty('--delay', `${Math.random()}s`);
    document.body.append(bit); setTimeout(() => bit.remove(), 2600);
  }
};
openGift.addEventListener('click', () => {
  const opened = gift.classList.toggle('open'); reveal.hidden = !opened;
  openGift.textContent = opened ? 'Close my little gift' : 'Open my little gift 🎁';
  openGift.setAttribute('aria-expanded', String(opened));
  if (opened) playConfetti();
});

'use strict';
// Animations are loaded only after an explicit click. Still images remain the
// default, including for visitors who prefer reduced motion.
const figures = [...document.querySelectorAll('[data-animation]')];
function stop(figure) {
  figure.querySelector('img').src = figure.dataset.still;
  const button = figure.querySelector('.play');
  button.textContent = 'Play animation';
  button.setAttribute('aria-pressed', 'false');
}
for (const figure of figures) {
  const button = figure.querySelector('.play');
  button.addEventListener('click', () => {
    const wasPlaying = button.getAttribute('aria-pressed') === 'true';
    for (const item of figures) stop(item);
    if (!wasPlaying) {
      figure.querySelector('img').src = figure.dataset.animation;
      button.textContent = 'Stop animation';
      button.setAttribute('aria-pressed', 'true');
    }
  });
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) for (const figure of figures) stop(figure);
});

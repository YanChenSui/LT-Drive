'use strict';
// Muted inline video allows autoplay and true pause/resume at the same frame.
for (const figure of document.querySelectorAll('.demo')) {
  const video = figure.querySelector('video');
  const button = figure.querySelector('.play');
  let manuallyPaused = false;
  let resumeAfterHidden = false;
  function update() {
    button.textContent = video.paused ? 'Play' : 'Pause';
    button.setAttribute('aria-pressed', String(video.paused));
    button.setAttribute('aria-label', `${video.paused ? 'Play' : 'Pause'}: ${video.getAttribute('aria-label')}`);
  }
  function play() {
    const attempt = video.play();
    if (attempt) attempt.catch(update);
  }
  // Set the property as well as the attribute for muted-autoplay compatibility.
  video.muted = true;
  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  button.addEventListener('click', () => {
    manuallyPaused = !video.paused;
    if (video.paused) play();
    else video.pause();
    update();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resumeAfterHidden = !video.paused;
      video.pause();
    } else if (resumeAfterHidden && !manuallyPaused) {
      resumeAfterHidden = false;
      play();
    }
  });
  update();
  if (!document.hidden) play();
}

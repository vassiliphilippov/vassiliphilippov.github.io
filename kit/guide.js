const film = document.querySelector('video');
const guide = document.querySelector('main');

film.addEventListener('ended', () => {
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  } else if (film.webkitDisplayingFullscreen && film.webkitExitFullscreen) {
    film.webkitExitFullscreen();
  } else if (document.webkitFullscreenElement) {
    document.webkitExitFullscreen();
  }
  film.hidden = true;
  document.body.classList.remove('watching');
  guide.hidden = false;
  guide.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

guide.querySelector('button').addEventListener('click', () => {
  guide.hidden = true;
  document.body.classList.add('watching');
  film.hidden = false;
  film.currentTime = 0;
  film.focus();
  film.play().catch(() => film.focus());
});

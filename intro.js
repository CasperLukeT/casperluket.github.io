(() => {
  'use strict';

  const PROFILE_URL = 'https://github.com/CasperLukeT';
  // Osobny zapis dla poprawionej wersji; błędna pierwsza próba nie blokuje intro.
  const STORAGE_KEY = 'casperluket:intro:redirect:v2';
  const REPLAY = new URLSearchParams(window.location.search).get('intro') === '1';
  const WAIT_LIMIT_MS = 10000;
  let video;
  let playButton;
  let status;
  let timer;
  let leaving = false;
  let waitingForClick = false;
  let attempt = 0;
  let lastTime = -1;

  function hasSeenIntro() {
    try { return window.localStorage.getItem(STORAGE_KEY) === '1'; }
    catch { return true; }
  }

  function goToGitHub(remember = false) {
    if (leaving) return;
    leaving = true;
    window.clearTimeout(timer);
    window.clearTimeout(window.introFallback);
    if (remember) {
      try { window.localStorage.setItem(STORAGE_KEY, '1'); }
      catch { /* Przejście do profilu działa również bez dostępu do pamięci. */ }
    }
    if (video) video.pause();
    // Powrót w przeglądarce nie prowadzi ponownie na ekran przekierowania.
    window.location.replace(PROFILE_URL);
  }

  function watchPlayback() {
    window.clearTimeout(timer);
    if (!leaving && !document.hidden && !waitingForClick) {
      timer = window.setTimeout(() => goToGitHub(), WAIT_LIMIT_MS);
    }
  }

  function playIntro() {
    if (leaving || document.hidden) return;
    waitingForClick = false;
    playButton.hidden = true;
    const currentAttempt = ++attempt;
    watchPlayback();
    const playback = video.play();
    if (playback && typeof playback.catch === 'function') {
      playback.catch(error => {
        if (leaving || document.hidden || currentAttempt !== attempt) return;
        if (error.name === 'NotAllowedError') {
          window.clearTimeout(timer);
          waitingForClick = true;
          playButton.hidden = false;
          status.textContent = 'Wybierz Play intro, aby odtworzyć animację, albo Skip, aby przejść do GitHuba.';
          playButton.focus({ preventScroll: true });
        } else {
          goToGitHub();
        }
      });
    }
  }

  function start() {
    try {
      if (!REPLAY && (hasSeenIntro() || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        goToGitHub();
        return;
      }

      video = document.getElementById('intro-video');
      playButton = document.getElementById('intro-play');
      status = document.getElementById('intro-status');
      const skip = document.getElementById('intro-skip');
      if (!video || !playButton || !status || !skip) {
        goToGitHub();
        return;
      }
      window.clearTimeout(window.introFallback);

      skip.addEventListener('click', event => {
        event.preventDefault();
        goToGitHub(true);
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
          event.preventDefault();
          goToGitHub(true);
        }
      });
      playButton.addEventListener('click', playIntro);
      video.addEventListener('ended', () => goToGitHub(true));
      video.addEventListener('error', () => goToGitHub());
      video.addEventListener('playing', () => {
        waitingForClick = false;
        playButton.hidden = true;
        watchPlayback();
      });
      video.addEventListener('waiting', watchPlayback);
      video.addEventListener('timeupdate', () => {
        if (video.currentTime > lastTime) {
          lastTime = video.currentTime;
          watchPlayback();
        }
      });
      document.addEventListener('visibilitychange', () => {
        if (leaving) return;
        if (document.hidden) {
          attempt++;
          window.clearTimeout(timer);
          video.pause();
        } else if (!waitingForClick) {
          playIntro();
        }
      });
      window.addEventListener('storage', event => {
        if (!REPLAY && event.key === STORAGE_KEY && event.newValue === '1') goToGitHub();
      });
      window.addEventListener('pagehide', () => {
        attempt++;
        window.clearTimeout(timer);
        video.pause();
      });
      window.addEventListener('pageshow', event => {
        if (!event.persisted || leaving) return;
        if (!REPLAY && hasSeenIntro()) goToGitHub();
        else if (!waitingForClick) playIntro();
      });

      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.loop = false;
      video.src = video.dataset.src;
      playIntro();
    } catch {
      goToGitHub();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();

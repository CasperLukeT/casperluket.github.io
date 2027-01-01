/* Intro uruchamia się najwyżej raz dla tej witryny w danym profilu przeglądarki.
   Bez bibliotek, ciasteczek i połączeń z zewnętrznymi usługami. */
(() => {
  'use strict';

  // Nie zmieniaj klucza przy aktualizacji plików: zachowuje pamięć wcześniejszej wizyty.
  const STORAGE_KEY = 'casperluket:intro:seen';
  const MAX_INTRO_MS = 8000;
  const FADE_MS = 240;
  const root = document.documentElement;

  try {
    if (window.localStorage.getItem(STORAGE_KEY) === '1') return;
    // Zapis od razu: odświeżenie w połowie filmu i Skip też zaliczają pierwszą wizytę.
    window.localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Bez dostępu do pamięci pomijamy intro, zamiast powtarzać je przy każdym wejściu.
    return;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  root.dataset.intro = 'active';
  let closed = false;
  let intro, video, skip, site;
  let closeTimer;
  const abort = new AbortController();
  const options = { signal: abort.signal };

  function finish({ instant = false, focus = true } = {}) {
    if (closed) return;
    closed = true;
    window.clearTimeout(watchdog);
    abort.abort();
    delete root.dataset.intro;

    site = site || document.getElementById('site');
    intro = intro || document.getElementById('intro');
    if (site) site.inert = false;
    if (video) video.pause();
    const hadFocus = intro && intro.contains(document.activeElement);

    if (focus && hadFocus) {
      const target = document.getElementById('page-title') || document.querySelector('#site main');
      if (target) {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }

    function removeIntro() {
      if (video) {
        video.removeAttribute('src');
        video.load();
      }
      if (intro) intro.remove();
    }

    if (instant || !intro || intro.hidden) {
      removeIntro();
    } else {
      intro.classList.add('is-closing');
      intro.inert = true;
      intro.setAttribute('aria-hidden', 'true');
      closeTimer = window.setTimeout(removeIntro, FADE_MS + 30);
    }

  }

  // Niezależnie od stanu sieci strona nie zostaje na czarnym ekranie.
  const watchdog = window.setTimeout(() => finish(), MAX_INTRO_MS);

  window.addEventListener('pagehide', () => {
    finish({ instant: true, focus: false });
    window.clearTimeout(closeTimer);
    if (intro) intro.remove();
  }, { once: true });

  function start() {
    if (closed) return;
    try {
      intro = document.getElementById('intro');
      video = document.getElementById('intro-video');
      skip = document.getElementById('intro-skip');
      site = document.getElementById('site');
      if (!intro || !video || !skip || !site) {
        finish({ instant: true });
        return;
      }

      site.inert = true;
      intro.hidden = false;
      skip.addEventListener('click', () => finish(), options);
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          finish();
        } else if (event.key === 'Tab') {
          // Jedyną aktywną kontrolką podczas intro jest Skip.
          event.preventDefault();
          skip.focus({ preventScroll: true });
        }
      }, options);

      video.addEventListener('ended', () => finish(), options);
      video.addEventListener('error', () => finish(), options);
      skip.focus({ preventScroll: true });
      video.muted = true;
      video.defaultMuted = true;
      video.loop = false;
      video.playsInline = true;
      // Adres przypisujemy tylko przy pierwszej wizycie, więc film nie pobiera się ponownie.
      video.src = video.dataset.src;
      const playback = video.play();
      if (playback && typeof playback.catch === 'function') playback.catch(() => finish());
    } catch {
      finish({ instant: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();

# CasperLukeT

A short arc reactor intro that leads to [my GitHub profile](https://github.com/CasperLukeT). The reactor assembles against a black background, lights up blue, and reveals the CasperLukeT name in metal.

[Open the intro](https://casperluket.github.io/) · [Replay the animation](https://casperluket.github.io/?intro=1)

The animation runs for five seconds, then opens my profile automatically. **Skip** and **Escape** take you there immediately.

It plays once per browser profile for this site. The visit is saved in `localStorage` only after the video finishes or you choose Skip. Later visits go straight to GitHub. An interrupted or failed playback is not saved as watched. Clearing site data or using another browser profile lets it play again.

This is a separate **GitHub Pages** site. Visiting `github.com/CasperLukeT` directly opens the regular GitHub profile; it does not run this intro. Use the Pages link to enter through the animation. Adding `?intro=1` replays it even if it has already been watched.

The video is silent and fits inside the window on desktop and mobile. If autoplay is blocked, **Play intro** starts it with a click. A missing video or stalled playback falls back to the profile. Reduced motion preferences and unavailable browser storage also bypass the animation in normal mode.

Built with HTML, CSS and JavaScript. No dependencies or build step. Keep `index.html`, `styles.css`, `intro.js` and the `assets` folder at the repository root. For GitHub Pages, select **Settings → Pages → Deploy from a branch → main → / (root)**.

For a local preview, run `python -m http.server 8000` in the project folder and open [localhost:8000/?intro=1](http://localhost:8000/?intro=1).

The storage key is `casperluket:intro:redirect:v2`. Keep it unchanged during routine updates so returning visitors do not have to watch the intro again.

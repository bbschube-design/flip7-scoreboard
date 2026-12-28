# flip7-scoreboard

A scoreboard for the card game Flip 7 With a Vengeance. It is a plain web page:
there is nothing to install or build.

## Put it on a phone

1. In this repository's Settings, open Pages, choose "Deploy from a branch",
   then `main` and `/ (root)`, and save. (Free accounts need a public repository.)
2. Open the address that Pages shows, on the phone.
3. iPhone: Share, then Add to Home Screen. Android: the menu, then Add to Home
   screen or Install app.

After the first visit it works offline. Scores stay on the phone that keeps them.

## Files

- `index.html`: the whole app. It also works opened by itself, with plainer fonts.
- `sw.js`: offline support. A new file the app needs offline must be added to its list.
- `manifest.webmanifest`, `icons/`: the home screen name and icon. The PNGs are drawn from `icon.svg`.
- `fonts/`: Barlow and Bowlby One, under the SIL Open Font License.

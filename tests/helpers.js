const { expect } = require('@playwright/test');

const button = (page, name) => page.getByRole('button', { name, exact: true });

/** Open the shelves. Spotify's player and pictures are stand-ins; nothing goes online. */
async function openShelves(page, { language = 'English' } = {}) {
  await page.route(/^https:\/\//, (route) => route.abort());
  await page.route('https://open.spotify.com/embed/iframe-api/v1', (route) => route.fulfill({ contentType: 'text/javascript', body: `
    window.played = [];
    window.onSpotifyIframeApiReady({ createController(box, { uri }, done) {
      box.textContent = 'Player for ' + uri;
      done({ addListener: (name, ready) => ready(), play: () => window.played.push(uri) });
    } });` }));
  await page.goto('/');
  if (language !== 'Français') await button(page, language).click();
}

const shelf = (page, name) => page.getByRole('list', { name, exact: true });
/** The CDs on one shelf, from the left. */
const cds = (page, name) => shelf(page, name).getByRole('button');
const names = (page, name) => cds(page, name).evaluateAll((all) => all.map((cd) => cd.getAttribute('aria-label')));

module.exports = { button, openShelves, shelf, cds, names, expect };

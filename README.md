# Migal's Music

A friend's CD collection as shelves of spines, each linked to its album on Spotify.
Live at <https://mco.dev/mcd/> (unlisted), in French by default, with an English switch.

- Hover over a CD for a preview, click it for details and a Spotify player.
- Click a shelf's name to change it. CDs can be added (from a Spotify album link, or just
  a title) and removed; every change is saved in the browser that made it.
- Drag a CD to move it, or press and hold first on a touch screen. With the keyboard,
  arrows move between CDs and Alt + arrows move the CD. The order is saved in the browser.

Static files, no build step. `build/wood.mjs` drew the wood in `img/`, and `build/spines.mjs`
picked the spine colours in `cds.js`. That file is the collection; its header explains the fields.
Serve the folder with any web server, such as `python3 -m http.server`.

Album covers and the player come from Spotify and belong to their owners.

## License

Code by Marc Cohen is licensed under the [Apache License 2.0](LICENSE). If you
redistribute it or build on it, keep the [NOTICE](NOTICE) file with your copy, as the
license requires. I'd also appreciate a credit in your README and on any website or app
you make from it, such as: *Based on [Migal's Music](https://github.com/mco-gh/mcd) by Marc Cohen.*

© 2026 Marc Cohen

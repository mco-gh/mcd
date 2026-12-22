# Migal's CDs

A friend's CD collection as shelves of spines, each linked to its album on Spotify.
Live at <https://mco.dev/mcd/> (unlisted), in French by default, with an English switch.

- Hover over a CD for a preview, click it for details and a Spotify player.
- Drag a CD to move it, or press and hold first on a touch screen. With the keyboard,
  arrows move between CDs and Alt + arrows move the CD. The order is saved in the browser.
- CDs on the top ledge show their covers.

Static files, no build step. `cds.js` is the collection; its header explains the fields.
Serve the folder with any web server, such as `python3 -m http.server`.

Album covers and the player come from Spotify and belong to their owners.

## License

Code by Marc Cohen is licensed under the [Apache License 2.0](LICENSE). If you
redistribute it or build on it, keep the [NOTICE](NOTICE) file with your copy, as the
license requires. I'd also appreciate a credit in your README and on any website or app
you make from it, such as: *Based on [Migal's CDs](https://github.com/mco-gh/mcd) by Marc Cohen.*

© 2026 Marc Cohen

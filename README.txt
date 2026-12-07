THE 53 v0.1 Foundation prototype
Upload index.html, css, js, assets and this README to the root of a GitHub repository. Enable Pages from main / (root). Local saves are browser-specific; export JSON backups. Roster import accepts the game's exported roster template, not arbitrary external files. Real-world team option uses fictional generated players unless you import your own data. This prototype has a regular season only, basic drive/play simulation, team-level box scores, injury tracking and payroll tracking (not enforced transactions). No playoffs, individual game stats, coach play calling, full cinematic, or custom league sizes yet. Simulation is not calibrated to NFL data.

Release maintenance: increment build in version.json and js/update.js together for each release; update local asset query strings and visible version. Auto reload occurs on the main menu only, with no open dialogs or pending cloud writes.

For each release, synchronize version, build, name and description in version.json and js/release.js, and bump local asset query strings in index.html. The installed-update toast reads RELEASE.description; the available-update notice reads version.json.

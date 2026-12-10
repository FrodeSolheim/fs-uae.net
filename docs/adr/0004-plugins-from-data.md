# The plugins come from data, a file per plugin

The Plugins page (`/plugins/`) and each plugin's own page (`/plugins/<plugin>/`) are made from a file per plugin in the `fs_plugins` collection, `_fs_plugins/<plugin>.md`: its front matter has the plugin's data, and its content is the plugin's description. The page lists them in their `order`, shows the first with `featured: true` in a card of its own, and a plugin's page has the description, the downloads by platform, how to install it, and its version history.

The fields:

- `title` (the name), `order`, `category` ("Emulation", "Disk formats" or "Game enhancement"), `version`, `summary` (one or two sentences, also the intro of the plugin's page), `icon` (a name in `_includes/icon.html`) and `platforms`.
- `compatibility`: `both` (FS-UAE 3.2 and 5) or `fs5`, with `min_version`, the first FS-UAE 5 version it works with (else the current alpha's, from `_data/releases.yml`).
- `downloads`: a `platform`, `arch` (none for an archive for every platform) and `url` each; the file name is the end of the URL.
- Optional: `tagline` (a few words, such as "PowerPC": the Windows, macOS and Linux download pages list the plugins that have one, with a file for the platform, as "<title> <version> — <tagline>"), `short` (a short description, for the plugins on the Download page, which shows those that have one), `featured`, `image` and `image_alt` (for the featured card), `announcement` (a URL), `released` (a date: "New" for 30 days), `requirements`, and `history` (a `version` and `notes` each).
- `coming_soon: true` shows a plugin that is not out yet, as "Coming soon", without download buttons; `published: false` keeps one out of the site altogether (`jekyll build --unpublished` shows it).

## Considered Options

- **A data file (`_data/plugins.yml`):** the list would be in one place, but Jekyll makes no pages from data without a generator plugin, so each plugin's page would need a file of its own anyway.
- **HTML on the page, as before:** each plugin's files were written out on the Plugins page and on the Download pages, so a new version meant changing every copy.

## Consequences

- The collection is called `fs_plugins`, since `plugins` in `_config.yml` is the list of Jekyll plugins.
- A plugin's Download button goes to the downloads on its page when it has a file per platform (the page shows their names, without a menu that needs JavaScript), and to the file when it has one, such as a Python plugin's single archive.
- The Windows, macOS and Linux download pages take the plugins' files from the collection (`_includes/download/plugins.html`). The other Download pages still list them themselves (in `download/` and `_includes/plugins-*.html`), so a new plugin version must be changed there too, until they take the files from the collection.
- The "Make your own plugin" card is shown only when `developer_guide` in `plugins.html` points to a guide to FS-UAE 5's plugin API.

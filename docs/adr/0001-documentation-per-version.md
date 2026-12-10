# The documentation has a section per version of FS-UAE

FS-UAE 3 and FS-UAE 5 work differently in most of what the documentation covers (the interface, Kickstart ROMs, folders, options), so each version has its own section, in a folder named by its major version: `docs/3/` (`/docs/3/`) and, when it comes, `docs/5/` (`/docs/5/`). `/docs/` lists the sections (`_data/docs.yml`). Each section is a copy of the documentation in that version's own repository, and there are no version-independent pages for now.

The older addresses of FS-UAE 3's documentation, `/docs/<page>`, are redirected by the server to `/docs/3/<page>`, but only where the site has nothing at the address. When a version is no longer developed, its section is archived: `archived: true` in `_data/docs.yml` puts a note at the top of each of its pages that it is about an older version, with a link to the current version's documentation.

## Considered Options

- **Merged documentation for both versions:** one page per topic, with the differences pointed out. Most pages would be full of "in FS-UAE 3 … , in FS-UAE 5 …", and they could not be copied from the versions' repositories.
- **Version-independent pages beside the sections** (such as one Kickstart ROMs page): even these topics differ between the versions (FS-UAE 5 has a ROM manager), and they would be one more place to keep up to date. The redirect leaves room for them: a page at `/docs/<page>` is served instead of redirected.
- **`/docs/v5/` instead of `/docs/5/`:** the version is written "FS-UAE 5" everywhere but in the git tags.
- **Moving FS-UAE 3's documentation only when FS-UAE 5's arrives:** every link made until then would point to an address without a version.

## Consequences

- FS-UAE 3 and FS-UAE Launcher link to `/docs/<page>` (the Launcher's option help to `/docs/options/<option>`), and installed copies cannot be changed, so the redirect must stay. It is a server redirect, not a page on the site, so locally (a build served from `_site`) the old addresses do not redirect.
- The pages link to `/docs/<page>`, as in their repositories; the `docs` and `option` layouts make such links point to the page's own section (`docs_version`, set for `docs/3/` in `_config.yml`'s `defaults`). Copying a version's pages here means only putting them in its folder.
- A new section needs a folder, an entry in `_data/docs.yml`, a `docs_version` default in `_config.yml`, and its own menu (the docs menu, `_includes/docs-menu.html`, is FS-UAE 3's).
- FS-UAE 5 links to `/docs/<page>` too; it should link to `/docs/5/<page>` before it is released as stable.

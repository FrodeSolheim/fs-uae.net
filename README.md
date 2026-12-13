# fs-uae.net

This repository contains the code and templates needed to generated the [FS-UAE](https://fs-uae.net) website. Right now, it mostly contains a dump (scraped) of the old wordpress site to make a static site independent of Wordpress and databases.

Later, this repository will evolve with new/improved content, and I expect the scraped content to be gradually replaced.

## Documentation

The documentation has a section per version of FS-UAE: `docs/3/` for FS-UAE 3 (`/docs/3/`), and later `docs/5/` for FS-UAE 5. `/docs/` (`docs/index.html`) lists them, from `_data/docs.yml`. See `docs/adr/0001-documentation-per-version.md`.

The documentation for FS-UAE 3 comes from the `docs` directory of the [fs-uae-3](https://github.com/FrodeSolheim/fs-uae-3) repository: submit changes there, and they will be synced over here. Maybe later the docs will be pulled automatically, but this is how it works for now.

## Decisions

The decisions behind how the site works are recorded in `docs/adr/` (not published), one file per decision.

## Building

You need jekyll and some plugins in order to build the site. Use bundler to install the dependencies from Gemfile with `bundle install`.

To develop the site with automatic rebuilds:
```
bundle exec jekyll serve
```

To build a static version in `_site`, with the search index for the docs:
```
make site
```

This runs `bundle exec jekyll build`, and then [Pagefind](https://pagefind.app/) (with `npx`, so it needs Node.js), which indexes the docs pages (those with `data-pagefind-body`: the `docs` and `option` layouts) into `_site/pagefind/` for the search page, `/docs/search/`. `jekyll serve` does not make the index, so search works only in a build served from `_site`, for example with `python3 -m http.server -d _site`.

## Deploying

The `Deploy` workflow (`.github/workflows/deploy.yml`) builds the site for every push to `main`
and uploads it to the server with rsync. Pull requests are only built.

## Caching

Stylesheets, scripts and the icons are linked with the `versioned` filter (`_plugins/versioned.rb`), which adds `?v=` and a hash of the file's content, so that their URLs change when they do: `{{ "/assets/download.js" | versioned | relative_url }}`. For `main.css`, the hash is of the Sass files and the files they link with `url(/assets/...)`, such as the fonts, and those links get their own `?v=` in the built stylesheet. The server lets browsers keep such URLs for good, and makes them check everything else, the pages too, every time (`fs-uae.net.caddy` in the `infra` repository). Link a new stylesheet or script the same way.

## Other directories

- `_scraped` - Contains a scraped copy of the old fs-uae.net wordpress site as of 2025-09-06.
- `templates/scraped` - Contains jinja2 templates based on the scraped pages (header and footer) are extracted to common templates (etc).

## Known issues

- The documentation (from .md files) often contains links which don't resolve after processing to html. Partially because the website uses a file.md -> directory/ structure for the generated site. Ideally, there would be a link format which made sense/works both when reading/browsing the .md files directly, and when the using the generated site. But on the surface, it does not look like that's going to work, and the links must either be changed in source, or they need to be transformed someshow before/when generating the website.

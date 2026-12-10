# The documentation is searched with Pagefind

The documentation's search runs in the browser, with an index that [Pagefind](https://pagefind.app/) makes from the built pages (`make site`, which runs it after Jekyll; the deploy workflow builds with it). Only the pages with `data-pagefind-body` are indexed: the `docs` and `option` layouts, not the menus, the scraped WordPress pages or the rest of the site. The page header has plain search fields, in the docs pages' bar and on `/docs/` (`_includes/site-bar.html`, `_includes/page-header/docs-search.html`), which open the search page, `/docs/search/`; it alone loads Pagefind's script and search box.

## Considered Options

- **Lunr.js or Fuse.js with an index made by Jekyll:** more code to write, and the browser downloads the whole index before the first search; Pagefind downloads only the parts a search needs.
- **A hosted search service, such as Algolia DocSearch:** searches would go to another site (see ADR 0002).
- **A form that searches an outside search engine (`site:fs-uae.net/docs`):** works without JavaScript, but sends readers to another site, with results only as good as its crawl.

## Consequences

- Searching needs JavaScript; without it, the search page says so and points to the documentation's menus. The rest of the site, and the documentation's pages, load no script for it.
- The index is made from `_site` after the build, so it works with any static site generator, but not with `jekyll serve`: search works only in a build served from `_site`.
- Building needs Node.js (Pagefind runs with `npx`, at the version in the `Makefile`).
- When FS-UAE 5's documentation comes (ADR 0001), its pages and FS-UAE 3's should get a version filter (`data-pagefind-filter`), so that a search can be limited to one version.

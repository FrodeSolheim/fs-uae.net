# The site makes no requests to other sites

Pages load everything from fs-uae.net itself: fonts, styles, scripts and images. The fonts (Inter, JetBrains Mono and Orbitron, as FS-UAE 5 bundles them) are self-hosted in `assets/fonts/`, cut to Latin as WOFF2 with fonttools' `pyftsubset` (86 KB in all), with their licences beside them. The site says that it does not track its visitors, and a request to another site would tell that site who visits which page.

## Considered Options

- **Google Fonts:** less to keep in the repository, but every visitor's browser would ask Google for the fonts, with the page as the referrer.
- **System fonts only:** nothing to download, but the front page's design uses Orbitron for the FS-UAE wordmark, as the About window in FS-UAE 5 does, and Inter for the text.

## Consequences

- A font, script or style a page needs is copied into the repository (with its licence) instead of linked from a CDN, and so are videos and images: a link to another site is fine, an embed is not.
- A new character outside the fonts' Latin subset (such as a symbol or a non-Latin script) falls back to a system font until the subset is cut again with it.
- The scraped WordPress pages (`layout: scraped`) had WordPress's emoji script, which could load emoji images from s.w.org in browsers that cannot draw an emoji; it is removed from the layout.

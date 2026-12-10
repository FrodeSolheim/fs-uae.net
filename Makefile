all: templates public_html

# The site in _site, with the docs' search index (_site/pagefind/, made by Pagefind from the built
# pages: see docs/search.html). The deploy workflow builds with this too.
PAGEFIND_VERSION = 1.6.0

site:
	bundle exec jekyll build
	npx --yes pagefind@$(PAGEFIND_VERSION) --site _site

public_html:
	mkdir -p public_html
	python3 _scripts/build.py

scrape:
	_scripts/scrape.sh
	_scripts/remove-empty-pages.py

templates:
	rm -Rf _templates/scraped
	mkdir -p _templates/scraped
	python3 _scripts/create-templates-from-scraped.py
	rm -Rf logs.html news/page/ docs/update.html

.PHONY: public_html scrape site templates

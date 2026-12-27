# Mukul Namagiri: portfolio

Live site: https://mukullight.github.io/cooperative/

A personal portfolio in the visual style of the Cooperative AI Foundation's website: flat green, deep green and grey bands, one typeface, hairline rules. It is not affiliated with or endorsed by the foundation. The logo mark is original and the typeface is [Instrument Sans](https://github.com/Instrument/instrument-sans) (SIL Open Font License), not the one the foundation uses.

## Run it

```
mkdocs serve                    # preview at http://127.0.0.1:8000/cooperative/
mkdocs gh-deploy                # publish to the gh-pages branch
python3 application/build.py    # rebuild the CV PDF and the link preview image
```

If the address ever changes, update `site_url` in `mkdocs.yml` and the portfolio link in `application/cv.html`, then rebuild the CV.

## Change the content

Most of the site is generated from `data/`:

| File | Used for |
| --- | --- |
| `data/writing.yml` | Every article, dashboard and book chapter on Research and Writing |
| `data/projects.yml` | Projects, and the Factity list on Experience |
| `data/experience.yml` | Roles, education, awards, volunteering |
| `data/skills.yml` | Skills, with an icon for each from `docs/images/skills/` |
| `data/books.yml` | Bookshelf |

To add an article, add an entry to `data/writing.yml` and a 960x600 preview to `docs/images/writing/`. The home page search picks it up automatically.

The papers are written out in `docs/research.md`. The items featured on the home page are listed at the top of `docs/index.md`.

## Layout

- `theme/`: one template per page, on top of `main.html`. Diagrams and the logo mark are in `theme/partials/`.
- `docs/assets/`: `site.css`, `site.js`, fonts, PDFs.
- `hooks.py`: loads `data/` for the templates.
- `application/`: source of the CV and link preview image.

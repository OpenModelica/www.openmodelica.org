# `www.openmodelica.org`

In order to test the webpage locally:

```bash
python3 scripts/bibliography.py  # generates the bibliography pages, see below
hugo serve
```

This prints the URL at which you can preview the webpage (minus some files that are only on the server and not in Git).
When files are modified, there is a JavaScript that will reload the browser window.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to write pages.

To create a new page:

```bash
hugo new content/news/openmodelica-1.21.0.md
```

And then edit the template in a text editor.

## config.toml

The config.toml file contains parameters that can be used inside of articles.
For example, it is possible to write code like:

```markdown
Report bugs in [GitHub]({{< param "bugreporting" >}})
```

There are also parameters for the release, stable and nightly versions that can be used to generate webpages.

## Download statistics

The [Download Statistics](https://openmodelica.org/download/statistics) page shows `/api/statistics.json`.
That file is not in Git: the Jenkins job runs `scripts/statistics.py` before `hugo`, which reads the monthly
numbers from the AWStats of build.openmodelica.org and writes `static/api/statistics.json`.

- The numbers are the sum rows of the AWStats extra sections in `scripts/awstats/extra-sections.conf`,
  which must be part of `/etc/awstats/awstats.conf.local` on the web server.
- The AWStats login is the Jenkins username/password credential with the ID `awstats`.
- Pull requests, other branches and builds without the login reuse the published numbers.

To see the page locally with the published numbers:

```bash
python3 scripts/statistics.py
hugo serve
```

## Bibliography

The pages of the journal papers, conference papers, PhD and licentiate theses, master theses and the whole
bibliography in the Research menu are generated from `doc/bibliography/openmodelica.bib` of the
[OpenModelica repository](https://github.com/OpenModelica/OpenModelica), so add or change entries there.
Each page shows the entries of one BibTeX type (`article`, `inproceedings`, `phdthesis`, `mastersthesis`).

The pages are not in Git: the Jenkins job runs `scripts/bibliography.py` before `hugo`, which downloads
`openmodelica.bib` from the master branch and writes the pages to `content/research/`.
The Jenkins job of OpenModelica starts the website job when `openmodelica.bib` changed on master.

To see the pages locally:

```bash
python3 scripts/bibliography.py                 # or --bib path/to/openmodelica.bib
hugo serve
```

## Diagrams

Diagrams such as `static/images/omstructure.svg` are drawn with [Mermaid](https://mermaid.js.org/).
Edit the source `static/images/<name>.mmd` (and the options in `<name>.mermaid.json`), then render
all diagrams and commit the SVG together with its source:

```bash
npm install
npm run diagrams
```

A GitHub workflow renders the diagrams of every pull request and fails if a committed SVG differs.
Its artifact `diagrams` holds the rendered SVGs. Put a diagram into a page with the `svg-figure`
shortcode, so that its text can be selected and its links work:

```markdown
{{< svg-figure src="/images/omstructure.svg" class="wide" caption="..." >}}
```

## Formatting

The Hugo templates (`layouts/`, `themes/openmodelica/layouts/`) and the theme stylesheets are formatted with
[Prettier](https://prettier.io/) and the Go template plugin, with the settings in `.prettierrc.json`.
Page content is not formatted. A GitHub workflow checks the formatting of every pull request.

```bash
npm install
npm run format        # format all files
npm run check-format  # only check
```

Prettier breaks `{{ if }}…{{ else }}…{{ end }}` blocks inside attribute values onto several lines,
which puts line breaks into the value. Use a single action instead, for example
`href="{{ .Params.external_url | default .RelPermalink }}"`.

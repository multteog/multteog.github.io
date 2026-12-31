# multteog.github.io

[Projects](https://multteog.github.io/) · [CUPBOKKI](https://multteog.github.io/cupbokki/)

This repository owns the project index and deploys a single GitHub Pages site. Each project has its own URL prefix.

| Path | Source | Published revision |
| --- | --- | --- |
| [`/cupbokki/`](https://multteog.github.io/cupbokki/) | [multteog/cupbokki](https://github.com/multteog/cupbokki) | [cupbokki/revision](cupbokki/revision) |

To publish a CUPBOKKI update, put the full tested commit SHA in `cupbokki/revision` and push to `main`. The [workflow](.github/workflows/pages.yml) builds the examples from that exact commit, checks preview images and Wasm hashes, then deploys the combined site. Reverting that file rolls back the project.

To add another project, give its output a separate folder under `_site/` in the workflow and link it from `index.html`. Keep all project assets within that folder and use relative URLs. Only the contents of `_site/` are published.

# multteog.github.io

[Projects](https://multteog.github.io/) · [CUPBOKKI](https://multteog.github.io/cupbokki/)

This repository owns the project index and deploys a single GitHub Pages site. Each project has its own URL prefix.

| Path | Source | Published revision |
| --- | --- | --- |
| [`/cupbokki/`](https://multteog.github.io/cupbokki/) | [multteog/cupbokki](https://github.com/multteog/cupbokki) | [cupbokki/revision](cupbokki/revision) |

## Automatic updates

The [publisher](.github/workflows/pages.yml) checks [CUPBOKKI CI](https://github.com/multteog/cupbokki/actions/workflows/verify.yml) every ten minutes. GitHub may delay scheduled runs. Only a successful push run for the current `main` commit qualifies. A pull request, tag, separate macOS run or older commit cannot advance the site.

The build checks preview images and Wasm hashes before publishing. After deployment a separate job records the published commit in `cupbokki/revision`. Leave this file to the workflow. A failed build keeps the previous deployment and the next check retries. Only this repository's built-in token is used.

A push to this site can publish other project changes while CUPBOKKI CI is pending. In that case it uses the last published CUPBOKKI revision. To check immediately, run **Publish projects** on `main`. Select **Rebuild** to republish an unchanged site.

## Adding projects

To add another project, give its output a separate folder under `_site/` in the workflow and link it from `index.html`. Keep all project assets within that folder and use relative URLs. Only the contents of `_site/` are published.

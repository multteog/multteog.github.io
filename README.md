# multteog.github.io

[Projects](https://multteog.github.io/) · [CUPBOKKI](https://multteog.github.io/cupbokki/)

This repository owns the project index and deploys a single GitHub Pages site. Each project has its own URL prefix.

| Path | Source | Published revision |
| --- | --- | --- |
| [`/cupbokki/`](https://multteog.github.io/cupbokki/) | [multteog/cupbokki](https://github.com/multteog/cupbokki) | [cupbokki/revision](cupbokki/revision) |

## Automatic updates

A successful [CUPBOKKI main build](https://github.com/multteog/cupbokki/actions/workflows/verify.yml) triggers a [deployment request](https://github.com/multteog/cupbokki/actions/workflows/publish-gallery.yml). It uses a dedicated deploy key to push a commit named `Request CUPBOKKI <sha>` with the source revision and CI run in `cupbokki/request`. There is no scheduled check.

The [publisher](.github/workflows/pages.yml) verifies the requested SHA against the current source `main` and its latest successful push result. It rejects stale requests, checks the preview images and Wasm hashes, and deploys the site. Only after deployment does a separate job update `cupbokki/revision`. Both files are maintained automatically.

A failed build leaves the previous deployment in place. Rerun the failed job to retry. For manual recovery, run **Publish projects** on `main`. Select **Rebuild** to republish an unchanged site. Changes to other projects can still deploy while CUPBOKKI checks are pending.

## Adding projects

To add another project, give its output a separate folder under `_site/` in the workflow and link it from `index.html`. Keep all project assets within that folder and use relative URLs. Only the contents of `_site/` are published.

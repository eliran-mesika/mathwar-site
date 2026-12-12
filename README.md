# BrainMarshal Public Site

Static public site for BrainMarshal. The canonical domain is `brainmarshal.mesikalabs.com`, including support/privacy/terms links. GitHub Pages publishes the main branch root. Cloudflare redirects the legacy `mathwar.mesikalabs.com` hostname to the canonical domain while preserving paths and query strings.

This repository owns the website. Do not edit the legacy `MathWar/docs` website copy.

## Validation

Run `python3 -m http.server 8090 --bind 127.0.0.1` and check `/`, `/support/`, `/privacy/`, `/terms/`, `/blog/`, `/blog/feed.json`, `/version.json`, `/robots.txt`, and `/sitemap.xml` at phone and desktop widths.

## Release status

`/app-ads.txt` publishes the authorized AdMob seller record copied from the
MesikaLabs AdMob account on 2026-10-16. The store developer website must point to
the canonical domain above. Publishing this file does not mean AdMob has crawled
it or approved either app; verify those statuses separately in AdMob.

## Landing pages

GitHub Pages publishes main at the repository root. With .nojekyll the checked-in static tree is the deployable output. Serve the root with the command above. No package install or cross-repository build is needed. Verify / and /he/ and the pages below before rollout. Public store availability must be checked again before publishing.

Check /he/blog/, /blog/, /version.json and both localized support and policy routes. The CTA targets are Apple ID 6809766309 and Play package com.mesikalabs.brainmarshal. Retain old media URLs for existing links. The 10-second clips use the 134 iOS assets.

Shared CSS and local font licenses are in assets/studio. Compare the shared studio.css with its counterparts before a family-wide change. The static HTML owns its own navigation. There is no remote include.

# DrSinister — World of Warplanes Mod Repository

A responsive static website for the DrSinister World of Warplanes Mod Pak.

## Files

- `index.html` — home page and mod catalog
- `changelog.html` — complete release archive from 2017–2026
- `styles.css` — responsive design
- `script.js` — homepage navigation and mod search/filter
- `changelog.js` — changelog navigation, year filter, and search
- `.nojekyll` — plain static-file publishing marker

## Publish with GitHub Pages

This is a public repository, suitable for GitHub Pages on GitHub Free.

1. Open **Settings** for this repository.
2. In the left sidebar, select **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**.
5. Select **Save**.
6. When deployment completes, use **Visit site** on the Pages settings screen.

Expected project URL: `https://crzyhlfazn.github.io/wowp-modpak-site/`.

## Development workflow

The private working repository is `CrzyHlfAzn/wowp-modpak-website`. Make and test changes there. When changes are ready to publish, sync the finished site files to this public deployment repository and commit them to `main`.

Everything committed here is public. Do not add secrets, tokens, private notes, or unreleased material.

## Downloads and compatibility

The download buttons point to EXE and RAR archives on the original OneDrive storage. The legacy Wix download page lists Mod Pak v1.5.0 for World of Warplanes version 2.1.43.0. This is the version stated by the source site, not a claim of compatibility with a newer game patch. The archives are not hosted in this repository.

## Source and accuracy notes

The release archive transcribes 88 date labels and 87 descriptions from the original Wix changelog. The 11 December 2017 date label has no accompanying description in the source page text and is shown as such rather than guessed.

## Review before launch

- Test both OneDrive download links.
- Verify current game-version compatibility.
- Review mod descriptions and creator credits.
- Test desktop and mobile layouts.
- Keep the original Wix site available until the replacement has been reviewed and launched.



## Branding and image assets

- The homepage hero uses the World of Warplanes game logo identified as an asset from the official 2016 press kit.
- The small site masthead uses the original CrzyHlfAzn/Wix logo.
- Mod screenshot galleries currently reference image files on the original Wix static media CDN. Before retiring Wix, copy these files into a local `assets/` folder and update the references so the replacement site no longer depends on Wix.


## Fuselage hero asset

The homepage hero is designed to show the World of Warplanes logo as a marking on an aircraft fuselage. Add the supplied image file at:

`assets/wowp-fuselage.jpg`

The transparent game logo remains an image overlay above this background. The image is generated background artwork; the game logo is the actual World of Warplanes mark.



## Mod catalog structure

The homepage catalog follows the eight groups and named variants shown on the original WoWp mod description page. Each named option is presented as an individual preview-and-description row rather than a multi-image gallery.

Some original Wix image groups contain more images than named options, or fewer images than options. Unmatched images are not assigned to a different mod without a clear label. The Blue / Yellow tracer option is therefore shown without a separate preview pending a confirmed matching screenshot.

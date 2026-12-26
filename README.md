# Yashvardhan Mishra — Portfolio

A static, responsive portfolio for Yashvardhan Mishra, a full-stack software engineer and applied AI specialist based in Kanpur, India. It presents seven projects, professional experience, technical capabilities, and direct contact links.

## Run locally

The site has no package or build dependencies. From the repository root, start a static server:

```powershell
py -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). If the Python launcher is unavailable, use any static HTTP server. Serving over HTTP makes project paths and image loading behave like a deployment.

## Project pages

`projects.json` contains project metadata, links, and image details. `case-studies.json` contains each case study's project-specific narrative and evidence boundaries. After editing either file, regenerate the static pages with:

```powershell
node tools/build-project-pages.js
```

The generator writes one static case-study page under `projects/<slug>/index.html` for each project. Page titles, descriptions, project details, links, and image-viewer markup are present in the generated HTML without a client-side content fetch.

## Updating project content

1. Edit the matching project in `projects.json` and its narrative in `case-studies.json`.
2. Keep roles, features, technology names, links, and implementation status aligned with repository or project evidence.
3. Run `node tools/build-project-pages.js`.
4. Update the matching homepage row in `index.html` so the short summary, image, and caption remain consistent.
5. Check every internal page, direct refresh, and external action in a browser.

The two website-only entries stay concise because this repository does not include implementation notes for those projects. Case studies use specific flows and decisions where project documentation supports them, and state the scope limits where it does not.

## Screenshots and privacy

Inspect screenshots at full size before adding them. Redact client names, account identifiers, private records, financial values, and other confidential details. Do not leave an unredacted source image in the deployable `assets/` directory; keep any retained originals outside the repository and deployment root.

The BlueShore, HELIOS, Economic Intelligence, and CloudPulse images are sanitized layout redraws with source data omitted. ASCEND keeps its real interface screenshots with the private account handle and a named sample entry covered. The source screenshots and unused legacy diagrams are retained in a private folder outside this repository. The layout redraws can be regenerated with `tools/sanitize-preview-assets.py` when the source folder is available; the script needs Pillow.

For new images, update `image`, `width`, `height`, and `alt` in `projects.json`. Add a `secondaryImage` object for an additional viewport. Keep the corresponding homepage image, caption, and case-study note aligned. Use `loading="lazy"` for below-the-fold homepage images; project detail images load eagerly because they are the page's primary content.

## Resume and experience

No current resume was available during this refinement. The homepage names the employers supplied in the brief but leaves individual titles, dates, and responsibilities out until they can be verified. It uses a mail link to request a resume copy. When a verified PDF is available, add it as `assets/Yashvardhan-Mishra-Resume.pdf`, replace the request link in `index.html` with a download link, and verify that the file opens.

## Technologies and assets

- Plain HTML, CSS, and JavaScript; no framework or runtime dependency.
- Light and dark themes, mobile navigation, a short CSS technology-strip introduction that settles into a horizontally scrollable list, and a native image-viewer dialog.
- Local SVG favicon and social preview artwork; no external font or icon requests.
- `styles.css` contains design tokens, spacing, project rows, and responsive styles. `script.js` contains theme, navigation, image-viewer, and copyright-year behavior.
- Edit the technology strip directly in `index.html`. Theme colors and motion preferences live in `styles.css`.

The Brihaspati and ROI Valley homepage images use optimized WebP sources with the original public-page screenshots as fallbacks. The ASCEND images use sanitized PNG fallbacks and WebP sources. The portrait uses the existing WebP source with a JPEG fallback. Dashboard content that contained private data is not served from this repository.

## Validation

There is no automated test suite. The project-page builder and client JavaScript can be syntax-checked with `node --check`. Static checks cover page generation, HTML structure, local links and assets, image dimensions, privacy-sensitive source files, and external-link attributes. Rendered browser and responsive viewport checks remain necessary before deployment. The supplied loopback preview is not reachable through the available remote QA route, and the current browser policy blocks local browser inspection.

## Deployment

Deploy the repository root to a static host with no build command. The production domain has not been confirmed. Set an absolute canonical URL, `og:url`, absolute social image URL, and sitemap after the production host is known; this avoids publishing a guessed domain. `robots.txt` currently allows indexing without naming a sitemap.

No deployment or external publishing is performed by this repository workflow.

# spikey — Graphic Design Portfolio

This is a deployable static frontend export. It includes the original compiled website's HTML, JavaScript, CSS, fonts, images, and animations, with the visible name and icon changed to **spikey** and the supplied black-and-white portrait placed in the hero and its profile thumbnail.

## Deploy with GitHub and Vercel

1. Extract the ZIP archive. Open the extracted folder containing `package.json`, `vercel.json`, `scripts/` and `public/`.
2. Create an empty GitHub repository and upload all of these files and folders, or push via Git. Do not upload the ZIP as a single file.
3. In Vercel, select **Add New → Project**, import the GitHub repository, and choose **Other** as the framework preset.
4. Use the repository root as the root directory. The included `vercel.json` configures the build command (`npm run build`) and output directory (`dist`). The build copies the original public assets into dist, relocates Vercel-reserved immutable paths, and adds the browser feature loader without changing the original compiled data.
5. Deploy. Vercel will serve the finished static frontend and its local assets.

No required environment variables or external dependencies are needed for the static frontend.

## Preview on your computer

Install Node.js if it isn't installed. In the extracted folder:

```sh
npm run dev
```

Open http://localhost:3000. Use `npm run build` to create and verify the Vercel-ready dist directory.

## Files

- `public/index.html`: pre-rendered page and Next.js browser hydration payload.
- `public/_next/static/`: original compiled JS/CSS and fonts.
- `public/work/` and `public/journey/`: complete downloaded artwork and thumbnails.
- `public/work/portrait-cut/01.webp`: updated, alpha-transparent main portrait.
- `public/favicon.ico`: new S icon.
- `asset-manifest.csv`: list of original exported files, sizes and SHA-256 checksums.
- `scripts/`: static verification and local preview utilities.

## Important notes

This is the public, compiled Next.js frontend, not the developer's original editable React/TypeScript project. Preserve the public asset paths. The original contact email, existing professional history, external links and original reference URL in metadata have been retained because no replacements were supplied. The portrait background was removed using an image edit; the site uses resized WebP derivatives. Other project artwork is unchanged. The desktop hero and key interactions were browser-tested. Mobile layout was not separately tested.

Use only the artwork, data and design material you have permission to publish.

## Spikey feature updates

The supplied component sources are in `src/`, with the original bundle instructions in `FEATURES.md`. The compiled site uses the browser-compatible implementation in `public/features/`. The optional Journey typography ribbon and red figure-eight ribbon have been removed from the live website; their supplied React source remains available for reference. Theme and sound controls and the red printing gallery remain active. The transparent services marquee appears directly above Journey and supports automated motion, pointer dragging, hover/focus pause and keyboard navigation. The left social rail appears only while the landing hero or footer is visible; the right page scroll indicator remains available throughout the page.

The landing hero now replaces the separate tool card with 11 interactive depth-sorted software badges based on the owner’s coloured portfolio reference. The existing DESIGNER heading is an editable kinetic type canvas with colour swatches, custom colour, draggable letters, spring-back, keyboard interaction and reset. Reduced-motion users receive a stationary orbit and immediate reset.

The portrait orbit uses a 16-degree upward-right tilt and a 0.324 minor-to-major axis ratio, matching the coloured reference layout. The original large availability/status panel is replaced by a compact, pulsing availability tag linking to Contact, with an equivalent mobile call to action. The visible software list excludes Canva and InDesign and includes After Effects, Premiere Pro, DaVinci Resolve and CorelDRAW.

The Cursor Text and Tech Text-inspired heading inspection effects have been removed. Headings keep their original text styling and entry animation. The independently editable and draggable DESIGNER lettering remains.

The portrait stage is lowered by a responsive 14–28 pixels and the original decorative rings are hidden. The 11 badges use recognisable brand colours at full opacity with depth conveyed by scale and layering. Dark-mode surfaces and contrast are corrected in the Journey, status, project, contact and print sections; the print gallery and inspection dialog now follow both themes. Designed app mockups retain their intentionally light artwork presentation.

The desktop scroll indicator is a graduated measuring ruler with a red progress pointer. It displays live progress, has section buttons for Home, Journey, Work, Print and Contact, and supports keyboard scrolling. The alternate print registration style and its switch have been removed.

The winding Journey path is now a Bézier pen-tool illustration: a dashed guide, red live path, true curve anchors and tangent handles, and a moving nib. The original scroll-linked reveal and milestone pin animations remain in place; the design adapts to light and dark themes.

The full-screen Thank You section is hidden. Its original professional-work disclaimer is displayed as a compact, theme-aware note in the footer; the Contact section and Print gallery remain intact.

The Capsitech showcase temporarily presents three interactive comparison panels: Creative Artboard and Creative Desk side by side on desktop (stacked on narrow screens), and Interactive Filmstrip below. All use the same five existing project files and support drag, selection, original artwork inspection and independent reset. The filmstrip adds swipe/drag navigation, keyboard navigation, previous/next arrows and a progress scrubber. The original folder is hidden while the owner compares designs; the existing heading and description remain.

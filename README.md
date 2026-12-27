# spikey — Graphic Design Portfolio

This is a deployable static frontend export. It includes the original compiled website's HTML, JavaScript, CSS, fonts, images, and animations, with the visible name and icon changed to **spikey** and the supplied black-and-white portrait placed in the hero and its profile thumbnail.

## Deploy with GitHub and Vercel

1. Extract the ZIP archive. Open the extracted folder containing `package.json`, `vercel.json`, `scripts/` and `public/`.
2. Create an empty GitHub repository and upload all of these files and folders, or push via Git. Do not upload the ZIP as a single file.
3. In Vercel, select **Add New → Project**, import the GitHub repository, and choose **Other** as the framework preset.
4. Use the repository root as the root directory. The included `vercel.json` configures the build command (`npm run build`) and output directory (`dist`). The build creates `dist/` from `public/` and safely relocates reserved Next.js immutable asset paths so Vercel accepts the static export. No artwork is changed.
5. Deploy. Vercel will serve the finished static frontend and its local assets.

No required environment variables or external dependencies are needed for the static frontend.

## Preview on your computer

Install Node.js if it isn't installed. In the extracted folder:

```sh
npm run dev
```

Open http://localhost:3000. Use `npm run build` to generate and verify the Vercel-ready `dist/` directory.

## Files

- `public/index.html`: pre-rendered page and Next.js browser hydration payload.
- `public/_next/static/`: original compiled JS/CSS and fonts.
- `public/work/` and `public/journey/`: complete downloaded artwork and thumbnails.
- `public/work/portrait-cut/01.webp`: updated, alpha-transparent main portrait.
- `public/favicon.ico`: new S icon.
- `asset-manifest.csv`: list of original exported files, sizes and SHA-256 checksums.
- `scripts/`: static verification, Vercel build, and local preview utilities.

## Important notes

This is the public, compiled Next.js frontend, not the developer's original editable React/TypeScript project. Preserve the public asset paths. The original contact email, existing professional history, external links and original reference URL in metadata have been retained because no replacements were supplied. The portrait background was removed using an image edit; the site uses resized WebP derivatives. Other project artwork is unchanged. The desktop hero and key interactions were browser-tested. Mobile layout was not separately tested.

Use only the artwork, data and design material you have permission to publish.

## Spikey feature bundle

The original selected-feature React/TypeScript files are preserved in `src/`, and the bundle instructions in `FEATURES.md`. Because this repository contains a compiled Next.js export rather than editable React source, `public/features/` implements the same feature designs and supplied sound utility in browser-native JavaScript and CSS without new dependencies. The Vercel build mounts the feature layer after the original page loads. The dark-mode and sound controls, Journey and flowing work ribbons, red print showcase, and print image dialogs reuse the existing artwork.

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

The Capsitech showcase uses the final Interactive Filmstrip, placed directly on the page beside the original heading and description, without a comparison box or concept label. It displays the five existing project files with swipe/drag, arrow keys, compact navigation arrows, a progress scrubber, and a click-to-enlarge artwork viewer. The previous folder and alternate concepts are no longer shown. The design stacks on smaller screens and follows both themes.

### Optional private studio access

The portfolio remains public until you activate its server-side PIN lock. To preview the keypad without enabling access control, visit `/unlock`. No real access code is stored in this repository.

The routing proxy (`proxy.ts`) has been tested in an isolated Vercel preview deployment. The live site remains public until production secrets are configured and the production deployment is rebuilt. In the Vercel project Environment Variables, add the following as **Secret** variables with the Production scope only when you are ready to lock the live site:
- `PORTFOLIO_PIN`: a random 4–16 digit code; 8+ digits are strongly recommended for real confidentiality. Four digits are only suitable for a casual invitation gate. Avoid dates and repeated digits.
- `PORTFOLIO_SESSION_SECRET`: a separate cryptographically random 32+ character value, never shared with guests.

The middleware verifies the PIN on the server, signs a 12-hour HttpOnly cookie, and protects pages, JavaScript and artwork; the keypad's mascot sprite and favicon are intentionally public. `/lock` clears the browser session. If the PIN is configured incorrectly or the signing secret is missing the site fails closed. In-process throttling is best effort across serverless instances; configure a Vercel Firewall rate-limiting rule for POST /unlock or use a durable shared limiter for stronger brute-force protection. Old deployment URLs and a public GitHub repository remain separate access paths; restrict those if confidentiality is important. Removing the PIN and redeploying disables the lock after the middleware is enabled. Run `node scripts/test-access.mjs` to check the server-side access flow.

### Free visitor analytics

The Vercel build includes the first-party Web Analytics script on Home, About and Works. Open the project's Analytics tab, enable Web Analytics on the Hobby plan, and redeploy. Verify that a page view is received after visiting the production URL. The client sends page-view analytics only; it does not collect PINs, contact-form entries or keypad clicks. Custom button events are not part of the free Vercel Web Analytics plan.

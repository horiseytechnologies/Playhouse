# Playhouse asset management

This guide is the handoff between the code and the visual assets you control.

## 1. Replace a Playhouse tool-card icon

Open `assets/icons/tools/` in the GitHub repository. Each tool has its own SVG file:

- `linkvault.svg`
- `splitmate.svg`
- `confession-box.svg`
- `habit-garden.svg`
- `quickpoll.svg`
- `letterbox.svg`
- `pricecheck.svg`
- `storychain.svg`
- `eventsnap.svg`
- `randomdraw.svg`
- `persona-runner.svg`
- `superpower.svg`
- `pressroom.svg`
- `receipt-generator.svg`
- `networth.svg`

To replace one, upload your own file with the same name and extension, replacing the existing file. The application will use it automatically after the GitHub change deploys.

The mapping is in `config/assets.js`. If you want to use a different filename or format, change the relevant path there. SVG is best for crisp icons; transparent WebP or PNG also works if you update the path.

## 2. Replace the Persona Runner welcome illustration

The current hero image is `persona-runner/images/asset_1.webp`. Replace that file with another WebP using the same filename. The central path is declared in `config/assets.js`.

## 3. Add Persona Runner character images

Do not put the full character library in GitHub. The catalogue creates 11,520 unique records with IDs from `PR-00001` through `PR-11520`.

Upload character images to the Supabase project named `playhouse`:

1. Open Supabase and select the `playhouse` project.
2. Open **Storage** and select the public bucket `persona-assets`.
3. Create a folder named `characters`.
4. Upload each character as a WebP file named exactly after its catalogue ID, for example `PR-00001.webp`.
5. Keep each file at or below 1 MB.

The application now looks for images at `persona-assets/characters/{ID}.webp`. The ID is generated in `persona-runner/js/catalogue.js`; do not rename IDs or add spaces to filenames. The bucket currently has no uploaded objects, so this folder path establishes the initial convention.

## 4. Pressroom and Receipt Generator assets

Fixed application artwork belongs in the matching GitHub folders under `assets/illustrations/`.

The Pressroom editor currently reads images selected by the user in the browser. The Receipt Generator currently handles receipt details in the browser. The Supabase buckets `pressroom-assets` and `receipt-assets` are reserved but are not connected to those upload flows yet. Do not assume that files placed in those buckets will appear in the applications until those integrations are built.

## 5. Change the Playhouse home-screen theme

Edit `config/theme.css` to change the main Playhouse home screen's colours, font tokens and corner radius. This file is loaded after the main stylesheet and is the single source for the home screen's theme variables.

The mini-apps currently retain their own product-specific styling. We can centralise those tokens when each mini-app receives its visual redesign.

## 6. Keep assets easy to maintain

- Keep filenames lowercase and use hyphens.
- Prefer SVG for icons and WebP for illustrations or backgrounds.
- Replace an existing asset in place when you want a quick visual swap.
- Change `config/assets.js` when the path or file type changes.
- Avoid embedding image data directly in JavaScript or HTML.

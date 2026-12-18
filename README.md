# Playhouse

Playhouse is a collection of independent mini-applications under one home. Each product keeps its own interface and route while sharing one deployment and one dedicated Supabase project.

## Applications

- `persona-runner/` — personality discovery and character catalogue.
- `pressroom/` — multi-page catalogue, lookbook, portfolio and publication studio.
- `receipt-generator/` — receipt creation studio.
- Root application — everyday tools, creative utilities and social experiences.

## Project structure

- `config/assets.js` — central map of replaceable visual assets.
- `config/theme.css` — central visual tokens for the Playhouse home screen.
- `assets/icons/tools/` — replaceable SVG icons used by the home-screen tool cards.
- `assets/` — shared brand assets, backgrounds and illustrations.
- `persona-runner/images/` — Persona Runner welcome illustration.
- `persona-runner/js/config.js` — Persona Runner image delivery and Supabase bucket settings.

## Asset management

Small, shared interface assets belong in GitHub under `assets/`. Replace an existing file using the same filename to update it without changing application code. See [Asset Management](docs/ASSET-MANAGEMENT.md) for the exact workflow.

Persona Runner's generated character illustrations belong in Supabase Storage, not GitHub. Upload them to the public `persona-assets` bucket under the `characters/` folder, using the catalogue ID as the filename, for example `PR-00001.webp`.

## Supabase

Project: `playhouse` (region: `eu-west-2`).

- `persona-assets` — public WebP character illustrations; 1 MB per-file limit.
- `pressroom-assets` — reserved for publication assets; 20 MB per-file limit. The current Pressroom upload flow still uses browser-local files.
- `receipt-assets` — reserved for receipt logos and image assets; 10 MB per-file limit. The current receipt builder does not yet upload assets to this bucket.

No ResearchDesk data or storage is used by Playhouse.

## Deployment

Static HTML, CSS and JavaScript. Deploy the repository root to Vercel with no build command.

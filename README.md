# Playhouse

Playhouse is a hub for independent mini-applications. Each product keeps its own folder, interface, and route while sharing one deployment and one dedicated Supabase project.

## Applications
- `persona-runner/` — personality discovery and character catalogue.
- `pressroom/` — multi-page catalogue, lookbook, portfolio and publication studio.
- `receipt-generator/` — reserved application folder; source migration is pending.
- Root application — the original collection of everyday tools.

## Supabase
Project: `playhouse` (region: `eu-west-2`).

Dedicated public asset buckets:
- `persona-assets` — WebP character illustrations, 1 MB per-file limit.
- `pressroom-assets` — images and PDFs, 20 MB per-file limit.
- `receipt-assets` — receipt logos and image assets, 10 MB per-file limit.

The applications are kept separate in code. Their storage is separated by bucket. No ResearchDesk data or storage is used by Playhouse.

## Deployment
Static HTML, CSS and JavaScript. Deploy the repository root to Vercel with no build command.

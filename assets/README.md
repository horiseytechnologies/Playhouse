# Playhouse visual assets

This folder contains small, shared visual assets used by the Playhouse interface and its mini-applications.

## Replace an icon or image

1. Open the relevant folder in the GitHub repository.
2. Upload your replacement using the exact same filename and extension.
3. Commit the change. Vercel will deploy the updated asset from GitHub.
4. If you want to use a different filename or file format, update the matching path in `config/assets.js`.

The home-screen tool icons are in `icons/tools/`. Their filenames are mapped in `config/assets.js`.

## Asset locations

- `branding/` — logos and brand marks.
- `backgrounds/` — reusable background artwork.
- `illustrations/` — product illustrations.
- `icons/tools/` — individual icons for every Playhouse tool card.
- `../persona-runner/images/` — the current Persona Runner welcome illustration.
- Supabase Storage `persona-assets/characters/` — the 11,520 generated Persona Runner character images.

## Recommended formats

- Icons: SVG, preferably a 48 × 48 viewBox with a transparent background.
- Illustrations and backgrounds: WebP.
- Logos: SVG.
- Keep individual shared images compressed. Do not put the full Persona Runner character library in GitHub; use the Supabase bucket instead.

For the exact upload instructions, see `docs/ASSET-MANAGEMENT.md`.

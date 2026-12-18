# Pressroom Studio

Migrated into the Playhouse repository from the existing Pressroom Studio source files. This remains a separate application with its own interface and route.

## Run
Open `index.html` or deploy with the Playhouse Vercel project. This version preserves the original browser-local workflow; user projects are not yet synced to Supabase.

## Storage
The Playhouse Supabase project has a dedicated `pressroom-assets` bucket for public publication assets. The current editor still keeps uploaded images in browser memory during the session. Persistent uploads are a separate integration task.

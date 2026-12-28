# Project architecture

- Deploy to Cloudflare Workers using the explicit static-assets configuration in `wrangler.jsonc`; this preserves the existing Vite app and supports client-side deep links without framework auto-configuration.
- Resolve Lovable asset pointers through the public Lovable origin in `src/assets/assets.ts`; external hosts such as Render do not serve the platform asset paths.
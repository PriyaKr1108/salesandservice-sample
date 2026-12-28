# Project architecture

- Deploy to Cloudflare Workers using the explicit static-assets configuration in `wrangler.jsonc`; this preserves the existing Vite app and supports client-side deep links without framework auto-configuration.
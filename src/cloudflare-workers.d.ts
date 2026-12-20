// The Worker runtime module the Cloudflare Vite plugin provides, typed for the one binding
// this app reads. Set DATABASE_URL in .dev.vars locally and as a Worker secret in production.
declare module 'cloudflare:workers' {
  export const env: { DATABASE_URL?: string };
}

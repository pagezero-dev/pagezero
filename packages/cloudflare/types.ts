export type D1DatabaseConfig = {
  binding: string
  name: string
  id?: string
  migrationsDir?: string
}

export type CloudflareConfig = {
  workerName: string
  d1: D1DatabaseConfig[]
  vars: {
    CLOUDFLARE_TURNSTILE_PUBLIC_KEY: string
    NEWSLETTER_SEGMENT_ID: string
  }
}

/**
 * Polar is opt-in. The `bindings.secret()` entries in `cloudflare.config.ts`
 * are commented out so `cf deploy` does not require them on the Worker.
 * Enable later with `cf workers secrets update` and uncomment those lines.
 *
 * @see https://developers.cloudflare.com/workers/configuration/secrets/#add-typescript-types-for-optional-secrets
 */
declare global {
  namespace Cloudflare {
    interface Env {
      POLAR_ACCESS_TOKEN?: string
      POLAR_WEBHOOK_SECRET?: string
    }
  }
}

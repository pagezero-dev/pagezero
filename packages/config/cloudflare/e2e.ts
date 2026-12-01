import development from "./development.ts"

const workerName = "pagezero-e2e"

const e2e = {
  ...development,
  workerName,
  vars: {
    CLOUDFLARE_TURNSTILE_PUBLIC_KEY: "",
    NEWSLETTER_SEGMENT_ID: "",
  },
}

export default e2e

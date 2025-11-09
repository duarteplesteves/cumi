/** biome-ignore-all lint/performance/noBarrelFile: Makes sense for the package */
// Client
export { EMAIL_FROM, resend } from "./lib/resend";
// Utilities
export { sendEmail } from "./lib/send-email";
// Templates
export { MagicLinkEmail } from "./templates/magic-link";

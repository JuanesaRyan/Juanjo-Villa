/** Public identifiers of the Juanjo Villa Sanity project (not secrets); env vars override. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "tnk8szpf";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

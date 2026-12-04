/** Public identifiers of the Juanjo Villa Sanity project (not secrets); env vars override. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "tnk8szpf";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

/** Read client for the site: published content only, CDN, and a short timeout so a slow Sanity falls back instead of hanging the page. */
export const clientOptions = { projectId, dataset, apiVersion, useCdn: true, perspective: "published" as const, timeout: 5000 };

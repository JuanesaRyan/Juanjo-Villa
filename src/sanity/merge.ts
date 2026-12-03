/**
 * Content merge rule (spec: docs/superpowers/specs/2026-12-03-admin-cms-design.md):
 * Sanity wins; lists from Sanity replace code lists whole (so deletes stick);
 * the TypeScript copy is used only where Sanity has nothing (missing doc/field)
 * or Sanity cannot be reached (see `safe`).
 */
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function mergeContent<T>(code: T, cms: unknown): T {
  if (cms === null || cms === undefined) return code;
  if (!isObject(code) || !isObject(cms)) return cms as T;
  const out: Record<string, unknown> = { ...code };
  for (const [key, value] of Object.entries(cms)) {
    if (key.startsWith("_")) continue; // Sanity system fields (_id, _type, _rev…)
    out[key] = mergeContent(out[key], value);
  }
  return out as T;
}

/** Runs a Sanity fetch; any failure (offline, bad config) returns the fallback. */
export async function safe<T>(fetcher: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fetcher();
  } catch (err) {
    console.error("[cms] Sanity unavailable, using code content:", err instanceof Error ? err.message : err);
    return fallback;
  }
}

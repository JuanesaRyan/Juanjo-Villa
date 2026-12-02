import { cacheLife } from "next/cache";

/** Current year, cached so pages stay statically prerendered (revalidated daily). */
export async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/**
 * Builds Studio field definitions from the English dictionary, so every string
 * on the site gets an editable field without a hand-written list. Pure: no
 * Sanity imports, so it runs in tests too.
 */
export type FieldDef = {
  name: string;
  title: string;
  type: "string" | "text" | "object" | "array";
  required?: boolean;
  /** Exact item count, for lists whose items are paired with page photos or icons. */
  length?: number;
  fields?: FieldDef[];
  of?: FieldDef[];
};

/** Lists the page pairs item-by-item with a photo spot or icon: editors may edit items but not add or remove them. */
export const FIXED: Record<string, number> = {
  "highlights.items": 4,
  "experience.items": 5,
  "villaPage.sections": 4,
  "accommodation.bedrooms": 2,
  "experiences.items": 5,
};

/** Paths edited elsewhere: photo alt text lives on photo documents, articles are their own documents. */
export const SKIP = ["photos", "journal.articles"];

const LONG = 80; // characters: longer sample copy gets a textarea

const titleOf = (name: string) => name.replace(/([a-z])([A-Z0-9])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());

function fieldOf(name: string, value: unknown, path: string, skip: string[]): FieldDef | null {
  if (skip.includes(path)) return null;
  const title = titleOf(name);
  if (typeof value === "string") return { name, title, type: value.length > LONG ? "text" : "string", required: true };
  if (Array.isArray(value)) {
    const item = fieldOf("item", value[0], `${path}[]`, skip);
    return item ? { name, title, type: "array", of: [item], ...(FIXED[path] ? { length: FIXED[path] } : {}) } : null;
  }
  if (typeof value === "object" && value !== null) {
    return { name, title, type: "object", fields: fieldsFrom(value as Record<string, unknown>, skip, path) };
  }
  return null;
}

export function fieldsFrom(sample: Record<string, unknown>, skip: string[] = [], prefix = ""): FieldDef[] {
  return Object.entries(sample)
    .map(([name, value]) => fieldOf(name, value, prefix ? `${prefix}.${name}` : name, skip))
    .filter((f): f is FieldDef => f !== null);
}

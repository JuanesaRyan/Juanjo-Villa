import { NextStudio } from "next-sanity/studio";
import config from "@juanjo/database/sanity.config";

export { metadata, viewport } from "next-sanity/studio";

export default function AdminPage() {
  return <NextStudio config={config} />;
}

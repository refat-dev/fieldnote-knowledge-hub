/** Static JSON search index generated at build time (consumed by Fuse.js on the client). */
import { getCollection } from "astro:content";
import { topics } from "../lib/topics";
export async function GET() {
  const guides = await getCollection("guides");
  const data = guides.map((g) => ({ slug: g.slug, title: g.data.title, description: g.data.description, topic: topics[g.data.topic].name, level: g.data.level,
    // strip markdown syntax for a compact full-text field
    body: g.body.replace(/[#*_>`\-\d.]+\s/g, " ").replace(/\s+/g, " ").slice(0, 1200) }));
  return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
}

/** Content collection schema: every guide is a Markdown file validated at build time. */
import { defineCollection, z } from "astro:content";
const guides = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(), description: z.string(), topic: z.enum(["energy", "food", "home", "travel", "money"]),
    date: z.coerce.date(), readMins: z.number(), featured: z.boolean().default(false), level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  }),
});
export const collections = { guides };

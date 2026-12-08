import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Each Portraits of Reno story is a markdown file in src/content/stories/.
const stories = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/stories" }),
  schema: z.object({
    number: z.number(),
    name: z.string(),
    headline: z.string(),          // shown after the name, in italics
    caption: z.string(),           // one line for the homepage and series grid
    type: z.string(),              // e.g. "Barber", "Athlete" (placeholder label)
    location: z.string(),
    date: z.string(),
    pullQuote: z.string(),
    hero: z.string().optional(),   // /images/... file
    gallery: z.array(z.object({ src: z.string().optional(), label: z.string(), wide: z.boolean().optional() })).default([]),
    questions: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    featured: z.boolean().default(false), // show on the homepage row
    example: z.boolean().default(false),  // true = placeholder story, hidden once you publish real ones
  }),
});

export const collections = { stories };

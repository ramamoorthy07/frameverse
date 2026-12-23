import { z } from "zod";
import { categories } from "@/data/categories";
import { ai } from "@/lib/server/ai";
import { fail, ok, parseBody } from "@/lib/server/http";
import { clientKey, rateLimit } from "@/lib/server/rateLimit";
import { aiQuerySchema } from "@/lib/validation";
import type { CategorySlug } from "@/types";

const categoryEnum = z.enum(categories.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]]);

const schemas = {
  search: aiQuerySchema,
  assistant: z.object({
    messages: z
      .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(600) }))
      .min(1)
      .max(20),
  }),
  recommend: z.object({
    occasion: categoryEnum,
    scale: z.enum(["intimate", "medium", "grand"]),
    priorities: z.array(z.enum(["candid", "portraits", "album", "speed", "multi-event"])).max(5),
  }),
  categorize: z.object({ photoId: z.string().min(1).max(80) }),
  ideas: z.object({ category: categoryEnum }),
};

type Feature = keyof typeof schemas;
const isFeature = (value: string): value is Feature => value in schemas;

export async function POST(request: Request, { params }: RouteContext<"/api/ai/[feature]">) {
  const { feature } = await params;
  if (!isFeature(feature)) return fail("Unknown AI feature.", 404);
  if (!rateLimit(clientKey(request, `ai-${feature}`), 30)) return fail("Too many requests. Please slow down.", 429);

  switch (feature) {
    case "search": {
      const parsed = await parseBody(request, schemas.search);
      return "response" in parsed ? parsed.response : ok(await ai.search(parsed.data.query));
    }
    case "assistant": {
      const parsed = await parseBody(request, schemas.assistant);
      return "response" in parsed ? parsed.response : ok(await ai.assistant(parsed.data.messages));
    }
    case "recommend": {
      const parsed = await parseBody(request, schemas.recommend);
      return "response" in parsed ? parsed.response : ok(await ai.recommend(parsed.data));
    }
    case "categorize": {
      const parsed = await parseBody(request, schemas.categorize);
      if ("response" in parsed) return parsed.response;
      const result = await ai.categorize(parsed.data.photoId);
      return result ? ok(result) : fail("Photograph not found.", 404);
    }
    case "ideas": {
      const parsed = await parseBody(request, schemas.ideas);
      return "response" in parsed ? parsed.response : ok(await ai.ideas(parsed.data.category));
    }
  }
}

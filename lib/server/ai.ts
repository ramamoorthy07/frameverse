import "server-only";
import { categories, categoryLabel } from "@/data/categories";
import { creativeIdeas } from "@/data/ideas";
import { findPhoto, portfolioPhotos } from "@/data/photos";
import { findService, services } from "@/data/services";
import { site } from "@/data/site";
import type { CategorySlug } from "@/types";
import type {
  AssistantMessage,
  AssistantResponse,
  CategorizeResponse,
  IdeasResponse,
  RecommendInput,
  RecommendResponse,
  SearchResponse,
} from "@/types/ai";

/** Contract for a future AI service. Swap `mockAI` for a real implementation without touching the UI. */
export interface AIProvider {
  search(query: string): Promise<SearchResponse>;
  assistant(messages: AssistantMessage[]): Promise<AssistantResponse>;
  recommend(input: RecommendInput): Promise<RecommendResponse>;
  categorize(photoId: string): Promise<CategorizeResponse | null>;
  ideas(category: CategorySlug): Promise<IdeasResponse>;
}

const meta = {
  provider: "mock" as const,
  note: "Demo mode: results come from keyword matching on curated metadata, not a real AI model.",
};

const synonyms: Record<string, string[]> = {
  sunset: ["sunset", "golden hour", "evening", "warm light"],
  golden: ["golden hour", "warm light", "evening"],
  outdoor: ["outdoor", "natural light", "beach", "temple"],
  outside: ["outdoor", "natural light"],
  cinematic: ["cinematic", "dramatic", "editorial", "spotlight"],
  dramatic: ["dramatic", "cinematic", "spotlight", "silhouette"],
  candid: ["candid", "laughter", "joyful"],
  romantic: ["romantic", "couple", "warm light"],
  traditional: ["traditional", "ceremony", "saree", "garland"],
  night: ["night", "neon", "evening"],
  bw: ["black and white"],
  monochrome: ["black and white"],
  black: ["black and white"],
  portrait: ["portrait"],
  portraits: ["portrait"],
  family: ["family", "group"],
  newborn: ["newborn", "baby"],
  baby: ["baby", "newborn"],
  bride: ["bride"],
  groom: ["groom"],
  couple: ["couple"],
  beach: ["beach"],
  stage: ["stage"],
  flowers: ["floral", "garland"],
  floral: ["floral"],
};

const categoryWords: Record<string, CategorySlug> = {
  wedding: "wedding",
  weddings: "wedding",
  marriage: "wedding",
  bridal: "wedding",
  engagement: "engagement",
  reception: "engagement",
  birthday: "birthday",
  party: "birthday",
  shower: "baby-shower",
  seemantham: "baby-shower",
  valaikappu: "baby-shower",
  newborn: "baby-shoot",
  infant: "baby-shoot",
  maternity: "maternity",
  pregnancy: "maternity",
  pregnant: "maternity",
  corporate: "corporate",
  conference: "corporate",
  business: "corporate",
};

const stopWords = new Set(["show", "me", "the", "a", "an", "of", "with", "and", "in", "on", "during", "photos", "photographs", "pictures", "images", "some", "please", "find", "i", "want", "like", "at"]);

function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s&-]/g, " ")
    .split(/\s+/)
    .filter((t) => t && !stopWords.has(t));
}

async function search(query: string): Promise<SearchResponse> {
  const tokens = tokenize(query);
  const wantedCategories = new Set<CategorySlug>();
  if (/baby\s+shower/i.test(query)) wantedCategories.add("baby-shower");
  const keywords = new Set<string>();

  for (const token of tokens) {
    if (categoryWords[token]) wantedCategories.add(categoryWords[token]);
    for (const tag of synonyms[token] ?? [token]) keywords.add(tag);
  }

  const results = portfolioPhotos
    .map((photo) => {
      const matched = [...keywords].filter((k) => photo.tags.some((tag) => tag === k || tag.includes(k)));
      const categoryHit = wantedCategories.has(photo.category);
      const score = matched.length + (categoryHit ? 2 : 0);
      return { photoId: photo.id, score, matched: categoryHit ? [categoryLabel(photo.category), ...matched] : matched };
    })
    .filter((r) => r.score > 0 && (wantedCategories.size === 0 || r.score > 1))
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);

  const allTags = new Set(portfolioPhotos.flatMap((p) => p.tags));
  const unmatched = tokens.filter(
    (t) => !categoryWords[t] && !(synonyms[t] ?? [t]).some((k) => [...allTags].some((tag) => tag.includes(k))),
  );

  return {
    ...meta,
    query,
    interpreted: { categories: [...wantedCategories], keywords: [...keywords], unmatched },
    results,
  };
}

async function assistant(messages: AssistantMessage[]): Promise<AssistantResponse> {
  const last = messages.filter((m) => m.role === "user").at(-1)?.content.toLowerCase() ?? "";
  const mentioned = categories.find((c) => last.includes(c.label.toLowerCase()) || last.includes(c.slug.replace("-", " ")));

  const respond = (reply: string, links: AssistantResponse["links"] = [], suggestions: string[] = []) => ({
    ...meta,
    reply,
    links,
    suggestions: suggestions.length ? suggestions : ["What should we wear?", "How do I book?", "Which package suits me?"],
  });

  if (/price|cost|rate|budget|charge|how much/.test(last)) {
    return respond(
      "Pricing depends on coverage, location and deliverables, so the studio shares a tailored quote after a quick enquiry. You can compare what each package includes on the services page.",
      [
        { label: "Compare packages", href: "/services" },
        { label: "Request a quote", href: mentioned ? `/book?service=${mentioned.slug}` : "/book" },
      ],
    );
  }
  if (/available|availability|date|free on|book|reserve/.test(last)) {
    return respond(
      "Live availability isn't connected to this assistant. Send a booking request with your preferred date and the studio will confirm availability with you directly. Nothing is reserved until they confirm.",
      [{ label: "Send a booking request", href: "/book" }, { label: "Ask on WhatsApp", href: `https://wa.me/${site.contact.whatsappNumber}` }],
    );
  }
  if (/wear|outfit|dress|saree|clothes|colour|color/.test(last)) {
    return respond(
      "Choose outfits that feel like you. Rich jewel tones such as emerald, wine and royal blue photograph beautifully, and solid colours age better than busy prints. For couples, coordinate rather than match: pick one shared accent colour.",
      [{ label: "See pose & theme ideas", href: "/discover#ideas" }],
      ["Any posing tips?", "Which package suits me?"],
    );
  }
  if (/pose|posing|awkward|camera shy|nervous/.test(last)) {
    return respond(
      "Most people feel awkward at first, and that's normal. Sessions start with simple, natural prompts such as walking, talking and holding hands, and the guidance builds from there. Try the theme and pose ideas tool for inspiration.",
      [{ label: "Pose & theme ideas", href: "/discover#ideas" }],
    );
  }
  if (/package|recommend|suit|which/.test(last)) {
    return respond("Try the package recommender below. Tell it the occasion, scale and what matters most, and it will suggest a starting point.", [
      { label: "Open the recommender", href: "/discover#recommend" },
    ]);
  }
  if (mentioned) {
    const service = findService(mentioned.slug);
    return respond(`${service?.title}: ${service?.description}`, [
      { label: `See ${mentioned.label.toLowerCase()} work`, href: `/portfolio?category=${mentioned.slug}` },
      { label: "Enquire", href: `/book?service=${mentioned.slug}` },
    ]);
  }
  return respond(
    `I can help with services, packages, what to wear, posing and how booking works. ${site.name} photographs weddings, engagements, birthdays, baby showers, baby shoots, maternity and corporate events.`,
  );
}

async function recommend(input: RecommendInput): Promise<RecommendResponse> {
  const service = findService(input.occasion) ?? services[0];
  let tier = 0;
  const reasons: string[] = [];

  if (input.scale === "medium") tier = 1;
  if (input.scale === "grand") {
    tier = 2;
    reasons.push("A larger celebration benefits from fuller coverage.");
  }
  if (input.priorities.includes("multi-event")) {
    tier = 2;
    reasons.push("You want coverage across more than one event.");
  }
  if (input.priorities.includes("album") && tier < 1) {
    tier = 1;
    reasons.push("A designed album is part of the higher tiers.");
  }
  if (input.priorities.includes("portraits") && tier < 1) {
    tier = 1;
    reasons.push("Signature includes dedicated portrait time.");
  }
  if (input.priorities.includes("candid")) reasons.push("Every package includes candid storytelling.");
  if (reasons.length === 0) reasons.push("Essential covers the key moments for a focused, intimate event.");

  const pkg = service.packages[tier];
  return { ...meta, packageId: pkg.id, packageName: pkg.name, serviceTitle: service.title, reasons };
}

async function categorize(photoId: string): Promise<CategorizeResponse | null> {
  const photo = findPhoto(photoId);
  if (!photo) return null;
  const others = categories.filter((c) => c.slug !== photo.category).slice(0, 2);
  return {
    ...meta,
    photoId,
    predictions: [
      { category: photo.category, confidence: 0.92 },
      ...others.map((c, i) => ({ category: c.slug, confidence: Number((0.05 - i * 0.02).toFixed(2)) })),
    ],
    tags: photo.tags.slice(0, 6),
  };
}

async function ideas(category: CategorySlug): Promise<IdeasResponse> {
  return { ...meta, category, ...creativeIdeas[category] };
}

export const mockAI: AIProvider = { search, assistant, recommend, categorize, ideas };
export const ai: AIProvider = mockAI;

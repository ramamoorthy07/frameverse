import type { CategorySlug } from "@/types";

/** Every AI response carries its provider so the UI can label mock output clearly. */
export interface AIMeta {
  provider: "mock";
  note: string;
}

export interface SearchResult {
  photoId: string;
  score: number;
  matched: string[];
}

export interface SearchResponse extends AIMeta {
  query: string;
  interpreted: { categories: CategorySlug[]; keywords: string[]; unmatched: string[] };
  results: SearchResult[];
}

export interface AssistantMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantResponse extends AIMeta {
  reply: string;
  suggestions: string[];
  links: { label: string; href: string }[];
}

export interface RecommendInput {
  occasion: CategorySlug;
  scale: "intimate" | "medium" | "grand";
  priorities: Array<"candid" | "portraits" | "album" | "speed" | "multi-event">;
}

export interface RecommendResponse extends AIMeta {
  packageId: string;
  packageName: string;
  serviceTitle: string;
  reasons: string[];
}

export interface CategorizeResponse extends AIMeta {
  photoId: string;
  predictions: { category: CategorySlug; confidence: number }[];
  tags: string[];
}

export interface IdeasResponse extends AIMeta {
  category: CategorySlug;
  themes: { title: string; description: string }[];
  poses: string[];
}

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
import { request } from "@/services/http";

const post = <T>(feature: string, json: unknown) => request<T>(`/api/ai/${feature}`, { method: "POST", json });

export const aiSearch = (query: string) => post<SearchResponse>("search", { query });
export const aiAssistant = (messages: AssistantMessage[]) => post<AssistantResponse>("assistant", { messages });
export const aiRecommend = (input: RecommendInput) => post<RecommendResponse>("recommend", input);
export const aiCategorize = (photoId: string) => post<CategorizeResponse>("categorize", { photoId });
export const aiIdeas = (category: CategorySlug) => post<IdeasResponse>("ideas", { category });

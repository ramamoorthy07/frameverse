import { request } from "@/services/http";

export const signIn = (email: string, accessCode: string) =>
  request<{ galleryId: string }>("/api/auth/login", { method: "POST", json: { email, accessCode } });

export const signOut = () => request<{ signedOut: true }>("/api/auth/logout", { method: "POST" });

export const saveFavorites = (photoIds: string[]) =>
  request<{ photoIds: string[] }>("/api/client/favorites", { method: "PUT", json: { photoIds } });

export const downloadUrl = (photoId: string) => `/api/client/download/${encodeURIComponent(photoId)}`;

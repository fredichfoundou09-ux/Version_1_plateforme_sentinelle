import { request, ApiResponse } from "./client";

export interface AuthMeResponse {
  id: string;
  username: string;
  name: string;
  role: string;
}

/** Connecte un utilisateur de manière sécurisée en vérifiant son rôle. */
export async function apiLogin(
  username: string,
  password: string,
  group?: string
): Promise<ApiResponse<{ token: string; user: AuthMeResponse }>> {
  return request("/auth/login", "POST", { username, password, group });
}

/** Récupère la session courante de l'utilisateur authentifié. */
export async function apiGetMe(): Promise<ApiResponse<AuthMeResponse>> {
  return request("/auth/me", "GET");
}

/** Déconnecte l'utilisateur et détruit la session sécurisée. */
export async function apiLogout(): Promise<ApiResponse<{ message: string }>> {
  return request("/auth/logout", "POST");
}

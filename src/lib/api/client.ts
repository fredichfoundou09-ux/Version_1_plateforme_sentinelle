// Client HTTP de base pour communiquer de manière sécurisée avec le backend Node.js.
// Maintient la session via cookie HTTP-Only sécurisé ou Bearer token stocké en mémoire de session.

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: number;
}

/** Exécute une requête HTTP sécurisée vers le serveur Express. */
export async function request<T>(
  path: string,
  method: "GET" | "POST" | "PUT" | "DELETE" = "GET",
  body?: any
): Promise<ApiResponse<T>> {
  const url = `${API_BASE}${path}`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Récupère le jeton JWT d'autorisation en mémoire s'il existe
  const token = sessionStorage.getItem("sn_token");
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    const data = await res.json();
    if (!res.ok) {
      return { error: data.error || "Une erreur est survenue.", status: res.status };
    }

    return { data: data as T, status: res.status };
  } catch (err: any) {
    return { error: "Impossible de joindre le serveur. Vérifiez votre connexion.", status: 503 };
  }
}

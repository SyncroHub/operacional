/**
 * Sessão simples do app operacional. O embed legacy não exige contrato de
 * sessão (o login antigo só redirecionava), mas mantemos um registro leve para
 * as futuras telas nativas saberem quem está logado.
 */

export const SESSION_KEY = "syncro_session";

export interface Session {
  email: string;
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function setSession(s: Session): void {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(s));
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

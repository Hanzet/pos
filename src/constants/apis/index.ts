export const AUTH_API = {
  // POST - Pública (sin token). Límite: 5 intentos por minuto por IP.
  login: "/auth/login",

  // POST - Pública. Rota el refresh token.
  refresh: "/auth/refresh",
} as const;

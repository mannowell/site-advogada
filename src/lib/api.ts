// Base da API (repo advogada-admin-api, endpoints /api/login, /api/leads,
// /api/agendamentos). Em produção, por omissão usa a mesma origem: o
// servidor web deve fazer proxy de /api para a API. VITE_API_URL permite
// apontar para outra origem (nesse caso a API precisa de CORS_ORIGINS com
// a origem deste site). Nunca colocar segredos em variáveis VITE_*: ficam
// visíveis no bundle do browser.
export const API_URL =
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3010' : '')

/** Mensagem de erro devolvida pela API ({ error: string }), se existir. */
export async function apiErrorMessage(response: Response): Promise<string | null> {
  try {
    const data: unknown = await response.json()
    if (data && typeof data === 'object' && 'error' in data) {
      const error = (data as { error: unknown }).error
      if (typeof error === 'string' && error.trim()) return error
    }
  } catch {
    // Resposta sem JSON (ex.: proxy/hosting sem API) — sem mensagem útil.
  }
  return null
}

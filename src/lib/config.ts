// Configuração pública do site.
//
// O número de WhatsApp já estava publicado em vários componentes e no
// README; fica centralizado aqui para a cliente confirmar/corrigir num só
// sítio. Não é um segredo, mas também não deve ser copiado para relatórios.
export const WHATSAPP_NUMBER = '351917666929'

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

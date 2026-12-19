// Validação pura do pedido de agendamento (testável sem browser).
// Espelha os limites da API (advogada-admin-api) e acrescenta o mínimo
// para o pedido ser útil: data/hora futuras e um contacto de resposta.

export interface BookingInput {
  tipo: string | null
  metodo: string | null
  nome: string
  email: string
  telefone: string
  data: string
  hora: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DATA_RE = /^\d{4}-\d{2}-\d{2}$/
const HORA_RE = /^([01]\d|2[0-3]):[0-5]\d$/

/** Devolve a mensagem de erro, ou null se o pedido estiver válido. */
export function validateBooking(input: BookingInput, today: Date = new Date()): string | null {
  if (!input.tipo) return 'Escolha o tipo de consulta.'
  if (!input.metodo) return 'Escolha o método de pagamento preferido.'
  const nome = input.nome.trim()
  if (!nome) return 'Preencha o nome.'
  if (nome.length > 120) return 'O nome é demasiado longo.'
  const email = input.email.trim()
  const telefone = input.telefone.trim()
  if (!email && !telefone) {
    return 'Indique um email ou WhatsApp para podermos responder.'
  }
  if (email && !EMAIL_RE.test(email)) return 'O email não parece válido.'
  if (telefone && telefone.replace(/\D/g, '').length < 8) {
    return 'O telefone/WhatsApp não parece válido (inclua o DDI).'
  }
  if (!DATA_RE.test(input.data)) return 'Escolha a data pretendida.'
  if (!HORA_RE.test(input.hora)) return 'Escolha a hora pretendida.'
  const quando = new Date(`${input.data}T${input.hora}:00`)
  if (Number.isNaN(quando.getTime())) return 'A data/hora não é válida.'
  if (quando.getTime() <= today.getTime()) {
    return 'Escolha uma data e hora futuras.'
  }
  return null
}

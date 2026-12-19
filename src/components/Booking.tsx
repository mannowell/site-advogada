import { useState } from 'react'
import { Calendar, CreditCard, Wallet, Landmark, BanknoteIcon, CheckCircle } from 'lucide-react'
import { whatsappUrl } from '../lib/config'

import { API_URL, apiErrorMessage } from '../lib/api'
import { validateBooking } from '../lib/booking'

const consultas = [
  { id: 'avaliacao', label: 'Consulta de Avaliação', desc: 'Análise completa do seu perfil', price: 150 },
  { id: 'revisao', label: 'Revisão de Processo', desc: 'Já iniciou? Nós revisamos', price: 200 },
  { id: 'familiar', label: 'Consultoria Familiar', desc: 'Para toda a família', price: 250 },
  { id: 'cidadania', label: 'Pack Cidadania', desc: 'Processo completo', price: 500 },
]

const paymentMethods = [
  { id: 'pix', icon: BanknoteIcon, label: 'Transferência Bancária Brasil', detail: 'Pix' },
  { id: 'boleto', icon: Wallet, label: 'Boleto Bancário', detail: 'Vence em 3 dias' },
  { id: 'cartao', icon: CreditCard, label: 'Cartão Internacional', detail: 'Stripe' },
  { id: 'iban', icon: Landmark, label: 'Transferência IBAN', detail: 'N26 / Revolut / Millennium' },
]

export default function Booking() {
  const [tipo, setTipo] = useState<string | null>(null)
  const [metodo, setMetodo] = useState<string | null>(null)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [data, setData] = useState('')
  const [hora, setHora] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [erro, setErro] = useState('')

  const consulta = consultas.find((c) => c.id === tipo)

  const agendar = async (e: React.FormEvent) => {
    e.preventDefault()
    const erroValidacao = validateBooking({ tipo, metodo, nome, email, telefone, data, hora })
    if (erroValidacao) {
      setErro(erroValidacao)
      return
    }
    setErro('')
    setEnviando(true)
    try {
      const r = await fetch(`${API_URL}/api/agendamentos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim(),
          telefone: telefone.trim(),
          tipoConsulta: consulta!.label,
          data,
          hora,
          metodoPagamento: paymentMethods.find((m) => m.id === metodo)!.label,
          valor: consulta!.price,
        }),
      })
      if (!r.ok) {
        const mensagem = await apiErrorMessage(r)
        setErro(
          mensagem
            ? `Não foi possível registar: ${mensagem}`
            : 'Não foi possível registar o agendamento neste momento. Tente novamente ou fale no WhatsApp.',
        )
        return
      }
      setEnviado(true)
    } catch {
      setErro('Não foi possível ligar ao servidor de agendamentos. Tente novamente ou fale no WhatsApp.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section id="contact" className="bg-white py-20">
      <div className="container-x max-w-2xl">
        <div className="text-center">
          <span className="eyebrow">Agende sua Consulta</span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Pronto para dar o primeiro passo?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-600">
            Peça uma consulta ou fale agora mesmo no WhatsApp. O pedido só fica confirmado depois de a Dra. Ana responder.
          </p>
        </div>

        {enviado ? (
          <div className="card mt-10 p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-600 animate-scale-in">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="mt-5 font-serif text-2xl text-ink-900">Pedido de agendamento registado!</h3>
            <p className="mt-2 text-ink-600">
              O pedido ficou guardado para a Dra. Ana analisar. Ela entrará em contacto para confirmar o dia/hora e, só então, enviar os dados de pagamento. Nenhum pagamento foi feito neste site.
            </p>
            <button onClick={() => { setEnviado(false); setTipo(null); setMetodo(null); setNome(''); setEmail(''); setTelefone(''); setData(''); setHora(''); }} className="btn-ghost mt-6">
              Fazer novo agendamento
            </button>
          </div>
        ) : (
          <form onSubmit={agendar} className="card overflow-hidden p-6 sm:p-8 mt-10">
            {/* Step 1: Service Selection */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="label-field">Tipo de Consulta</span>
                <span className="text-xs text-ink-400">Passo 1 de 3</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {consultas.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setTipo(item.id)}
                    className={`flex items-start gap-4 rounded-xl border p-4 text-left transition-all hover:border-gold-400 ${
                      tipo === item.id ? 'border-gold-500 bg-gold-50' : 'border-ink-200'
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-serif text-base font-semibold text-ink-900">{item.label}</p>
                      <p className="text-xs text-ink-500">{item.desc}</p>
                      <p className="mt-1 text-sm font-semibold text-gold-600">€{item.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Data e hora */}
            <div className="mt-8 border-t border-ink-100 pt-6">
              <span className="label-field">Escolha o melhor dia e hora para si</span>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label-field" htmlFor="booking-data">Data</label>
                  <input
                    id="booking-data"
                    type="date"
                    required
                    min={new Date().toISOString().slice(0, 10)}
                    className="input-field"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label-field" htmlFor="booking-hora">Hora</label>
                  <input
                    id="booking-hora"
                    type="time"
                    required
                    className="input-field"
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Dados de contacto */}
            <div className="mt-8 border-t border-ink-100 pt-6">
              <span className="label-field">Os seus dados</span>
              <div className="mt-3 space-y-3">
                <input
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  aria-label="Nome completo"
                  className="input-field"
                  placeholder="Nome completo *"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    aria-label="Email"
                    className="input-field"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <input
                    type="tel"
                    autoComplete="tel"
                    maxLength={30}
                    aria-label="WhatsApp com DDI"
                    className="input-field"
                    placeholder="WhatsApp (com DDI)"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-8 border-t border-ink-100 pt-6">
              <span className="label-field">Pagamento (preferência)</span>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {paymentMethods.map((method) => (
                  <button
                    type="button"
                    key={method.id}
                    onClick={() => setMetodo(method.id)}
                    className={`flex items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:border-gold-400 ${
                      metodo === method.id ? 'border-gold-500 bg-gold-50' : 'border-ink-200'
                    }`}
                  >
                    <method.icon className="h-5 w-5 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-sm font-medium text-ink-900">{method.label}</p>
                      <p className="text-xs text-ink-400">{method.detail}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {erro && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{erro}</p>}

            <p className="mt-6 text-xs text-ink-500">
              O pagamento não é processado neste site: a escolha acima é só a sua
              preferência e os dados de pagamento são enviados depois da confirmação.
              Os dados do pedido são guardados apenas para a Dra. Ana responder.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col gap-3">
              <button type="submit" disabled={enviando} className="btn-primary w-full">
                {enviando ? (
                  <>Registando...</>
                ) : (
                  <><Calendar className="h-4 w-4" /> Agendar Consulta {consulta && `· €${consulta.price}`}</>
                )}
              </button>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full inline-flex justify-center"
              >
                Prefiro falar no WhatsApp
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}


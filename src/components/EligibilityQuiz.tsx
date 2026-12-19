import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle, Send, Loader2 } from 'lucide-react'
import { whatsappUrl } from '../lib/config'
import { API_URL } from '../lib/api'
import { questions, results, calculateResult } from '../lib/quiz'

export default function EligibilityQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [result, setResult] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState<'guardado' | 'whatsapp' | null>(null)
  const [started, setStarted] = useState(false)

  const selectOption = (value: string) => {
    const newAnswers = { ...answers, [questions[step].id]: value }
    setAnswers(newAnswers)

    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      // Calculate result
      setResult(calculateResult(newAnswers))
    }
  }

  const restart = () => {
    setStep(0)
    setAnswers({})
    setResult(null)
    setShowForm(false)
    setSent(null)
    setStarted(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!result) return
    setSending(true)

    // 1. Guardar o lead no painel da Dra. Ana. Só dizemos que foi
    // recebido se a API confirmar (2xx); caso contrário, o WhatsApp é o
    // canal que resta e o ecrã final diz isso com clareza.
    let guardado = false
    try {
      const r = await fetch(`${API_URL}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: formData.name.trim(),
          email: formData.email.trim(),
          telefone: formData.phone.trim(),
          visto: results[result].title,
          respostas: answers,
        }),
      })
      guardado = r.ok
    } catch {
      guardado = false
    }

    // 2. Abrir WhatsApp com a recomendação. Se o browser bloquear a
    // janela, o ecrã final tem um botão para abrir manualmente.
    const mensagem = [
      'Olá Dra. Ana! Fiz a triagem no site e recebi esta recomendação:',
      '',
      `*${results[result].title}*`,
      '',
      `Nome: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      formData.phone.trim() ? `Telefone/WhatsApp: ${formData.phone.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappUrl(mensagem), '_blank', 'noopener,noreferrer')
    setSending(false)
    setSent(guardado ? 'guardado' : 'whatsapp')
  }

  // Intro screen
  if (!started) {
    return (
      <section id="quiz" className="bg-ink-50 py-24">
        <div className="container-x max-w-xl text-center">
          <span className="eyebrow">Triagem de Elegibilidade</span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Descubra o visto certo em 2 minutos
          </h2>
          <p className="mt-4 text-ink-600">
            Responda a algumas perguntas simples e receba uma recomendação personalizada.
          </p>
          <button onClick={() => setStarted(true)} className="btn-primary mt-8">
            Começar Triagem <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    )
  }

  // Result screen
  if (result && !showForm) {
    const r = results[result]
    return (
      <section id="quiz" className="bg-ink-50 py-16">
        <div className="container-x max-w-2xl">
          <div className="card overflow-hidden p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Triagem de elegibilidade concluída</span>
              <button onClick={restart} className="text-sm text-gold-600 hover:text-gold-700">
                Recomeçar
              </button>
            </div>

            <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-600">
              <CheckCircle className="h-8 w-8" />
            </div>

            <h3 className="mt-5 font-serif text-2xl text-ink-900">A sua recomendação</h3>
            <p className="mt-2 text-sm text-ink-500">Com base nas suas respostas, o caminho mais indicado é:</p>

            <div className="mt-5 rounded-2xl border border-gold-200 bg-gold-50 p-6">
              <p className="font-serif text-xl font-semibold text-gold-800">{r.title}</p>
              <p className="mt-2 text-sm text-ink-700">{r.description}</p>
              <p className="mt-1 text-sm text-ink-500">{r.details}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700">
                <CheckCircle className="h-4 w-4" />
                Prazo: {r.time}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button onClick={() => setShowForm(true)} className="btn-primary">
                Enviar para a Dra. Ana <Send className="h-4 w-4" />
              </button>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                Tirar dúvidas no WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs text-ink-400">
              Resultado meramente informativo. Consulte a Dra. Ana para uma avaliação completa do seu caso.
            </p>
          </div>
        </div>
      </section>
    )
  }

  // Contact form after result
  if (result && showForm) {
    if (sent) {
      return (
        <section id="quiz" className="bg-ink-50 py-16">
          <div className="container-x max-w-xl text-center">
            <div className="card p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-600 animate-scale-in">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="mt-5 font-serif text-2xl text-ink-900">
                {sent === 'guardado' ? 'Recomendação registada!' : 'Falta confirmar no WhatsApp'}
              </h3>
              <p className="mt-2 text-ink-600">
                {sent === 'guardado'
                  ? 'O seu resultado ficou guardado para a Dra. Ana analisar. Se abriu o WhatsApp, envie a mensagem para falar diretamente com ela.'
                  : 'Não conseguimos guardar o resultado no site neste momento. Envie a mensagem que abriu no WhatsApp para a Dra. Ana receber a sua triagem.'}
              </p>
              <button onClick={restart} className="btn-ghost mt-6">
                Fazer nova triagem
              </button>
            </div>
          </div>
        </section>
      )
    }

    return (
      <section id="quiz" className="bg-ink-50 py-16">
        <div className="container-x max-w-xl">
          <div className="card p-6 sm:p-8">
            <button onClick={() => setShowForm(false)} className="flex items-center gap-1 text-sm text-ink-500 hover:text-ink-900">
              <ArrowLeft className="h-4 w-4" /> Voltar ao resultado
            </button>

            <div className="mb-6 flex items-center justify-between">
              <span className="eyebrow">Onde enviamos o seu resultado?</span>
            </div>
            <p className="text-sm text-ink-500 mb-6">
              Receba a sua recomendação e fale diretamente com a Dra. Ana.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label-field" htmlFor="quiz-nome">Nome</label>
                <input
                  id="quiz-nome"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  className="input-field"
                  placeholder="Seu nome completo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="label-field" htmlFor="quiz-email">Email</label>
                <input
                  id="quiz-email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  className="input-field"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="label-field" htmlFor="quiz-telefone">Telefone / WhatsApp</label>
                <input
                  id="quiz-telefone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  className="input-field"
                  placeholder="+351 912 345 678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <p className="text-xs text-ink-500">
                Ao enviar, os dados acima e as respostas da triagem são guardados para a
                Dra. Ana responder ao seu pedido e a mensagem abre no WhatsApp. Não envie
                documentos nem dados sensíveis nesta fase.
              </p>
              <button
                type="submit"
                disabled={sending}
                className="btn-primary mt-6 w-full"
              >
                {sending ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Enviando...</>
                ) : (
                  <><Send className="h-4 w-4" /> Enviar triagem</>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    )
  }

  // Questions
  const question = questions[step]
  return (
    <section id="quiz" className="bg-ink-50 py-16">
      <div className="container-x max-w-2xl">
        <div className="card overflow-hidden p-6 sm:p-8">
          {/* Progress */}
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink-500">
            <span>Passo {step + 1} de {questions.length}</span>
            <span>{Math.round(((step + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full rounded-full bg-gold-500 transition-all duration-500"
              style={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="mt-6 animate-fade-in">
            <h3 className="font-serif text-2xl text-ink-900">{question.question}</h3>
          </div>

          <div className="mt-5 space-y-3">
            {question.options.map((option) => (
              <button
                key={option.value}
                onClick={() => selectOption(option.value)}
                className="w-full rounded-xl border border-ink-200 px-4 py-4 text-left text-sm font-medium text-ink-700 transition-all hover:border-gold-400 hover:bg-gold-50 hover:text-gold-800"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

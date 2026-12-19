import { CheckCircle, Scale, BookOpen, FileCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whatsappUrl } from '../lib/config'

const highlights = [
  {
    icon: CheckCircle,
    stat: '25+',
    label: 'Anos de Experiência',
    desc: 'Há mais de 25 anos a ajudar famílias brasileiras a migrar para Portugal com segurança, clareza e total cumprimento da lei.',
  },
  {
    icon: Scale,
    stat: '3.500+',
    label: 'Famílias Atendidas',
    desc: 'Cada número representa uma família que confiou no nosso escritório.',
  },
  {
    icon: BookOpen,
    stat: 'Ordem dos Advogados',
    label: 'Inscrição ativa',
    desc: 'Tudo verificado e registrado na Ordem dos Advogados de Portugal.',
  },
  {
    icon: FileCheck,
    stat: '98%',
    label: 'Taxa de Aprovação',
    desc: 'Uma das maiores taxas de sucesso em processos de imigração portugueses.',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-ink-50 py-20">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <span className="eyebrow">Sobre</span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
              Uma advogada reconhecida, com números que falam por si.
            </h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Sou a Dra. Ana Costa, advogada portuguesa com mais de 25 anos de experiência. 
              Ajudo famílias brasileiras a migrar com segurança, clareza e sem burocracia escondida.
            </p>
            <p className="mt-4 text-ink-600 leading-relaxed">
              A sua nova vida em Portugal começa com a advocacia certa. 
              Da primeira dúvida até à chegada a Portugal, acompanhamos cada passo do seu processo.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((h) => (
                <div key={h.label} className="card flex items-start gap-4 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                    <h.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-ink-900">{h.stat}</p>
                    <p className="text-xs uppercase tracking-wider text-ink-500">{h.label}</p>
                    <p className="mt-1 text-sm text-ink-600">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Eligibility CTA */}
          <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-8 py-14 text-center sm:px-14">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
            <div className="relative">
              <span className="eyebrow text-gold-400 mb-4">Teste Rápido</span>
              <h3 className="text-balance font-serif text-3xl font-semibold text-white sm:text-4xl">
                Descubra em minutos qual visto é o ideal para o seu perfil.
              </h3>
              <p className="mx-auto mt-4 max-w-xl text-ink-300">
                Responda a algumas perguntas simples e receba uma recomendação personalizada.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/triagem" className="btn-primary">
                  Fazer Triagem <CheckCircle className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-white border-ink-700 hover:border-gold-400"
                >
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

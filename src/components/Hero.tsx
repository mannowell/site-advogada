import { ArrowRight, Award, Users, Star, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whatsappUrl } from '../lib/config'

const stats = [
  { icon: Award, value: '25+', label: 'Anos de Experiência' },
  { icon: Users, value: '3.500+', label: 'Famílias Atendidas' },
  { icon: Star, value: '98%', label: 'Taxa de Aprovação' },
  { icon: CheckCircle, value: '100%', label: 'Transparência' },
]

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-ink-950 pt-20">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.15]" />

      {/* Glow Effects */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-sage-500/10 blur-3xl" />

      <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* Left Content */}
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            Advocacia de Imigração
          </div>

          <h1 className="mt-6 text-balance font-serif text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Há mais de 25 anos a ajudar famílias brasileiras a migrar para Portugal com segurança, clareza e total cumprimento da lei.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
            Dra. Ana Costa — Advogada portuguesa especializada em imigração. 
            Da primeira dúvida até à chegada a Portugal, acompanhamos cada passo do seu processo.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/triagem" className="btn-primary">
              Descubra seu Visto <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              Falar no WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-400">
            {stats.map((stat) => (
              <div key={stat.label} className="inline-flex items-center gap-1.5">
                <stat.icon className="h-4 w-4 text-gold-400" />
                <span className="font-semibold text-white">{stat.value}</span>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative animate-fade-up [animation-delay:200ms]">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-gold-500/20 to-sage-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
              <img
                src="/dra.jpg"
                alt="Dra. Ana Costa - Advogada de Imigração"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-5">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-md">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-500 text-ink-950">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif text-base font-semibold text-white">Dra. Ana Costa</p>
                    <p className="text-xs text-gold-300">Conselho Regional de Lisboa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

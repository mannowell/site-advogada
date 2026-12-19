import { ShieldCheck, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Início', to: '/' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Triagem', to: '/triagem' },
  { label: 'Depoimentos', to: '/depoimentos' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contato', to: '/contato' },
]

const services = [
  'Visto D7',
  'Visto D8 (Nómada Digital)',
  'Visto D2 (Empreendedor)',
  'Visto de Trabalho',
  'Cidadania Portuguesa',
  'Reagrupamento Familiar',
]

export default function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950 text-ink-200">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-ink-950">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="font-serif text-lg font-semibold text-white">Dra. Ana Costa</span>
              <p className="text-xs uppercase tracking-[0.18em] text-gold-400">Advocacia de Imigração</p>
            </div>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-300">
            Há mais de 25 anos a ajudar famílias brasileiras a migrar para Portugal 
            com segurança, clareza e total cumprimento da lei.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Links</p>
          <nav className="space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block text-ink-300 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Services */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">Serviços</p>
          <div className="space-y-3 text-sm">
            {services.map((s) => (
              <Link
                key={s}
                to="/servicos"
                className="flex items-start gap-2.5 text-ink-300 transition-colors hover:text-white"
              >
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{s}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-ink-800">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-400 sm:flex-row">
          <p>© 2026 Dra. Ana Costa. Todos os direitos reservados.</p>
          <p>Conselho Regional de Lisboa · Ordem dos Advogados</p>
          <Link to="/admin" className="underline-offset-2 hover:underline">
            Área da Advogada
          </Link>
        </div>
      </div>
    </footer>
  )
}

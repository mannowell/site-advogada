import { useState } from 'react'
import { Menu, X, ShieldCheck } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { whatsappUrl } from '../lib/config'

const navLinks = [
  { label: 'Início', to: '/' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Triagem', to: '/triagem' },
  { label: 'Depoimentos', to: '/depoimentos' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contato', to: '/contato' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-gold-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <span className="font-serif text-lg font-semibold text-ink-900 hidden sm:inline-flex">
            Dra. Ana Costa
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-ink-100 hover:text-ink-900 ${
                location.pathname === link.to
                  ? 'bg-ink-100 text-ink-900'
                  : 'text-ink-700'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 transition-colors hover:border-gold-400 hover:text-gold-600 sm:inline-flex"
          >
            Fale Conosco
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full p-2 text-ink-800 lg:hidden"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="border-t border-ink-100 bg-white px-5 pb-6 pt-2 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-ink-100 ${
                  location.pathname === link.to ? 'bg-ink-100 text-ink-900' : 'text-ink-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 rounded-xl bg-gold-500 px-4 py-3 text-center text-sm font-semibold text-ink-950"
            >
              Fale no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import EligibilityQuiz from './components/EligibilityQuiz'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Booking from './components/Booking'
import Footer from './components/Footer'

// O painel admin só é descarregado por quem abre /admin — visitantes do
// site institucional não precisam desse código.
const Admin = lazy(() => import('./components/Admin'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <section className="bg-ink-50 py-24">
      <div className="container-x max-w-xl text-center">
        <span className="eyebrow">Página não encontrada</span>
        <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
          Esta página não existe
        </h2>
        <p className="mt-4 text-ink-600">
          O endereço pode ter mudado. Volte ao início ou faça a triagem de elegibilidade.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            Voltar ao início
          </Link>
          <Link to="/triagem" className="btn-ghost">
            Fazer triagem
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Router>
        <ScrollToTop />
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/servicos" element={<Services />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/triagem" element={<EligibilityQuiz />} />
            <Route path="/depoimentos" element={<Testimonials />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contato" element={<Booking />} />
            <Route
              path="/admin"
              element={
                <Suspense
                  fallback={
                    <section className="bg-ink-50 py-24 text-center text-ink-600">
                      A carregar o painel…
                    </section>
                  }
                >
                  <Admin />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  )
}

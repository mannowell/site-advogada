import { Star, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whatsappUrl } from '../lib/config'

const testimonials = [
  {
    name: 'Ricardo Almeida',
    location: 'São Paulo, Brasil',
    text: 'Cheguei perdido com tantas regras. A Dra. Ana explicou tudo de um jeito que entendi na hora. Em 4 meses meu D7 foi aprovado e minha família inteira estava em Portugal. Sem complicações, sem sustos.',
    rating: 5,
    type: 'Visto D7',
  },
  {
    name: 'Camila Oliveira',
    location: 'Belo Horizonte, Brasil',
    text: 'Trabalho remoto há anos e queria sair do Brasil. A Dra. Ana montou todo o processo do D8 e ainda me ajudou com o NIF e a conta bancária. Profissional do começo ao fim. Recomendo de olhos fechados.',
    rating: 5,
    type: 'Visto D8',
  },
  {
    name: 'Juliana e Carlos Mendes',
    location: 'Lisboa, Portugal',
    text: 'Abrimos a nossa cafetaria em Lisboa graças à Dra. Ana. Ela cuidou do plano de negócio, do registo e do visto. Sentimos confiança em cada etapa. Hoje vivemos o nosso sonho.',
    rating: 5,
    type: 'Visto D2',
  },
  {
    name: 'Fernanda Costa',
    location: 'Porto Alegre, Brasil',
    text: 'Descobri que tinha direito à cidadania pelo meu avô. A Dra. Ana tratou de toda a documentação histórica e da apostila. Recebi o meu passaporte português em 14 meses. Sou eternamente grata.',
    rating: 5,
    type: 'Cidadania',
  },
  {
    name: 'Lucas Santos',
    location: 'Rio de Janeiro, Brasil',
    text: 'Consegui um contrato em Portugal e não sabia por onde começar. A Dra. Ana me guiou em cada passo, desde o visto até o NISS. Em 2 meses estava a trabalhar legalmente. Atendimento humano e direto.',
    rating: 5,
    type: 'Visto de Trabalho',
  },
  {
    name: 'Patrícia e Marcos',
    location: 'Cascais, Portugal',
    text: 'Viemos com dois filhos pequenos e muito medo do desconhecido. A Dra. Ana foi mais que uma advogada, foi um apoio. Tudo deu certo e hoje estamos instalados em Cascais. Obrigada de coração.',
    rating: 5,
    type: 'Reagrupamento Familiar',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20">
      <div className="container-x">
        <div className="text-center">
          <span className="eyebrow">Depoimentos</span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Histórias reais de brasileiros que fizeram Portugal casa
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-600">
            Mais de 3.500 famílias já confiaram na Dra. Ana. Estas são algumas das suas histórias.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card flex flex-col p-7 transition-transform hover:-translate-y-1">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                  <Quote className="h-4 w-4" />
                </div>
                <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-semibold text-gold-700">
                  {t.type}
                </span>
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-700">{t.text}</p>

              <div className="mt-5 border-t border-ink-100 pt-4">
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="mt-2 font-serif text-base font-semibold text-ink-900">{t.name}</p>
                <p className="text-xs text-ink-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="font-serif text-2xl text-ink-900">A próxima história de sucesso pode ser a sua</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/triagem" className="btn-primary">Iniciar Triagem</Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

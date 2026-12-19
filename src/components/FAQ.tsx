import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { whatsappUrl } from '../lib/config'

const faqs = [
  {
    q: 'Preciso de um visto para entrar em Portugal?',
    a: 'Brasileiros não precisam de visto para turismo até 90 dias. No entanto, para residir legalmente em Portugal, é necessário solicitar o visto adequado ao seu perfil (D7, D8, D2, trabalho, etc.) antes da viagem ou após a entrada, dependendo do caso.',
  },
  {
    q: 'Quanto tempo demora o processo de visto?',
    a: 'Depende do tipo de visto. O D8 pode ser aprovado em 2-4 meses, o D7 em 3-6 meses. Vistos de trabalho e D2 levam de 4-8 meses. A cidadania portuguesa pode levar de 12 a 36 meses. Estes prazos são estimados e podem variar.',
  },
  {
    q: 'Posso trabalhar em Portugal com o visto D7?',
    a: 'O visto D7 é para quem tem rendimentos passivos. Atividades remuneradas em Portugal não são permitidas com este visto. Para trabalhar, é necessário o visto de trabalho ou o D8 (nómada digital).',
  },
  {
    q: 'Preciso falar português de Portugal?',
    a: 'Para a maioria dos vistos, não é exigido conhecimento avançado de português. Apenas para a cidadania portuguesa é exigido nível A2 (básico). O português do Brasil é perfeitamente compreendido em Portugal.',
  },
  {
    q: 'Quanto custa o processo de imigração?',
    a: 'Os custos variam conforme o tipo de visto e a complexidade do processo. Além dos honorários advocatícios, há taxas consulares, custos com documentação (traduções, apostilas), seguros e outros. Agende uma consulta para um orçamento personalizado.',
  },
  {
    q: 'A Dra. Ana atende online?',
    a: 'Sim! Atendemos clientes em todo o Brasil e Portugal por videochamada. Após a consulta, todo o acompanhamento é feito por email, WhatsApp e plataforma digital. Não precisa estar em Lisboa para começar o seu processo.',
  },
  {
    q: 'O que é a Apostila de Haia?',
    a: 'É a legalização de documentos brasileiros para serem válidos em Portugal. Documentos como certidões de nascimento, casamento, diplomas e antecedentes criminais precisam ser apostilados em cartório no Brasil antes de serem apresentados às autoridades portuguesas.',
  },
  {
    q: 'Posso levar a minha família?',
    a: 'Sim, através do reagrupamento familiar. Cônjuge, filhos menores (ou maiores dependentes) e ascendentes a cargo podem solicitar autorização de residência com base no seu visto. Cada caso é analisado individualmente.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="bg-ink-50 py-20">
      <div className="container-x max-w-3xl">
        <div className="text-center">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">
            Sem jargão: o que cada coisa significa
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-600">
            Explicamos em palavras simples os termos que vai ouvir durante o processo.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="card overflow-hidden transition-all duration-300"
            >
              <button
                type="button"
                aria-expanded={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="font-serif text-lg text-ink-900 pr-8">{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 pb-6' : 'max-h-0'
                }`}
              >
                <p className="px-6 text-sm leading-relaxed text-ink-600">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-ink-700">Ainda com dúvidas?</p>
          <p className="text-sm text-ink-500 mt-1">A Dra. Ana ajuda a escolher o caminho certo</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-4 inline-flex"
          >
            Tirar dúvida no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

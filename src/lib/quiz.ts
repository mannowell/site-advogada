// Lógica pura da triagem de elegibilidade (testável sem browser).
//
// Isto é uma orientação inicial, não uma decisão jurídica: os prazos são
// estimativas genéricas e cada caso depende de documentos e da análise da
// advogada. Quando as respostas não apontam para um visto concreto, o
// resultado é uma avaliação individual — nunca um visto inventado.

export interface QuizQuestion {
  id: string
  question: string
  options: { value: string; label: string }[]
}

export const questions: QuizQuestion[] = [
  {
    id: 'income',
    question: 'Qual é a sua principal fonte de renda?',
    options: [
      { value: 'passive', label: 'Aposentadoria / pensão / aluguéis (renda passiva)' },
      { value: 'remote', label: 'Trabalho remoto / freelancer / nómada digital' },
      { value: 'business', label: 'Tenho empresa ou quero abrir negócio em Portugal' },
      { value: 'jobseek', label: 'Pretendo procurar emprego em Portugal' },
      { value: 'none', label: 'Ainda não tenho renda fixa' },
    ],
  },
  {
    id: 'amount',
    question: 'Qual o valor aproximado da sua renda mensal?',
    options: [
      { value: 'low', label: 'Até €1.000' },
      { value: 'mid', label: '€1.000 a €2.500' },
      { value: 'high', label: '€2.500 a €4.000' },
      { value: 'veryhigh', label: 'Acima de €4.000' },
      { value: 'variable', label: 'Varia mês a mês' },
    ],
  },
  {
    id: 'family',
    question: 'Vai migrar com família?',
    options: [
      { value: 'alone', label: 'Sozinho(a)' },
      { value: 'couple', label: 'Com cônjuge' },
      { value: 'children', label: 'Com cônjuge e filhos' },
      { value: 'alone_children', label: 'Só com os filhos' },
    ],
  },
  {
    id: 'ancestry',
    question: 'Tem ascendência portuguesa ou já vive legalmente em Portugal há tempo?',
    options: [
      { value: 'ancestry', label: 'Tenho ascendente português (pai/mãe/avó)' },
      { value: 'resident', label: 'Já vivo legalmente em Portugal' },
      { value: 'no', label: 'Não, é a minha primeira vez' },
    ],
  },
  {
    id: 'timing',
    question: 'Quando pretende mudar-se?',
    options: [
      { value: 'soon', label: 'Nos próximos 3 meses' },
      { value: 'medium', label: 'Em 3 a 6 meses' },
      { value: 'later', label: 'Mais de 6 meses' },
      { value: 'undecided', label: 'Ainda não decidi' },
    ],
  },
]

export interface QuizResult {
  title: string
  description: string
  details: string
  /** Prazo estimado genérico — nunca uma promessa de aprovação. */
  time: string
}

// Os títulos são enviados à API no campo `visto` (máx. 80 caracteres).
export const results: Record<string, QuizResult> = {
  d7: {
    title: 'Visto D7 — Visto de Residência para Aposentados e Rentistas',
    description: 'Para quem tem rendimentos estáveis sem precisar de trabalhar.',
    details: 'Aposentados, investidores com renda de aluguéis, dividendos ou pensões.',
    time: '3 a 6 meses (estimativa)',
  },
  d8: {
    title: 'Visto D8 — Visto para Nómadas Digitais',
    description: 'Para quem trabalha remotamente para empresas fora de Portugal.',
    details: 'Freelancers, nómadas digitais e trabalhadores remotos.',
    time: '2 a 4 meses (estimativa)',
  },
  d2: {
    title: 'Visto D2 — Visto de Empreendedorismo',
    description: 'Para quem quer abrir ou investir num negócio em Portugal.',
    details: 'Empreendedores, startups e investidores com plano de negócio.',
    time: '4 a 8 meses (estimativa)',
  },
  jobseek: {
    title: 'Visto de Procura de Trabalho',
    description: 'Para entrar em Portugal e procurar emprego legalmente.',
    details: 'Profissionais qualificados que querem trabalhar em Portugal.',
    time: 'Até 180 dias (estimativa)',
  },
  citizenship: {
    title: 'Cidadania Portuguesa',
    description: 'Para brasileiros com vínculo legal a Portugal.',
    details: 'Ascendência portuguesa ou 5 anos de residência legal.',
    time: '12 a 36 meses (estimativa)',
  },
  avaliacao: {
    title: 'Avaliação individual do seu caso',
    description: 'As suas respostas não apontam para um único visto.',
    details:
      'Sem renda fixa definida, ou já a viver legalmente em Portugal, o caminho certo depende dos seus documentos e prazos. Fale com a Dra. Ana para uma avaliação do caso concreto.',
    time: 'Depende do caso',
  },
}

export function calculateResult(answers: Record<string, string>): string {
  if (answers.ancestry === 'ancestry') return 'citizenship'
  // Já residente: cidadania depende de anos de residência e outros
  // requisitos que a triagem não pergunta — não prometer um caminho.
  if (answers.ancestry === 'resident') return 'avaliacao'
  switch (answers.income) {
    case 'passive':
      return 'd7'
    case 'remote':
      return 'd8'
    case 'business':
      return 'd2'
    case 'jobseek':
      return 'jobseek'
    default:
      // 'none' ou resposta em falta: sem base para recomendar um visto.
      return 'avaliacao'
  }
}

# Site institucional — advogada de imigração

Site de cliente (advogada de imigração, famílias brasileiras → Portugal):
apresentação, serviços, triagem de elegibilidade, depoimentos, FAQ, pedido
de agendamento e painel admin (`/admin`) ligado à API do repo
`advogada-admin-api`. Código proprietário — ver `LICENSE`.

> **Estado:** reparado e testado localmente, **não publicado** nesta
> revisão. Antes de publicar/entregar é preciso a cliente confirmar o
> conteúdo (ver «Por confirmar com a cliente») e a API estar no ar com a
> senha admin rodada (ver repo `advogada-admin-api`).

## Stack

- Vite + React 19 + TypeScript + React Router
- Tailwind CSS v4 (paleta gold/sage/ink), Lucide React
- Sem PWA de propósito: é um site institucional com painel de dados
  pessoais; cache/instalação não traz benefício e complica atualizações.

## Desenvolvimento

```bash
npm ci
npm run dev        # http://localhost:5173
npm test           # lógica pura (triagem, agendamento, WhatsApp)
npm run lint
npm run build      # tsc + vite build → dist/
```

Em desenvolvimento, os formulários e o painel chamam a API em
`http://localhost:3010` (repo `advogada-admin-api`). Sem a API a correr:
a triagem avisa que não guardou e encaminha para o WhatsApp; o
agendamento e o painel mostram erro claro. Nada finge ter sido guardado.

## Configuração

| Variável | Significado |
|---|---|
| `VITE_API_URL` | Base da API. Vazia (recomendado) = mesma origem, com o servidor web a fazer proxy de `/api` para a API. Outra origem exige `CORS_ORIGINS` na API. Nunca colocar segredos em `VITE_*`. |

O número de WhatsApp público está centralizado em `src/lib/config.ts`
(confirmar/corrigir num só sítio).

## Compatibilidade com a API (`advogada-admin-api`)

Verificado contra o código reparado da API (PR aberto, ainda sem merge —
não assumir que está no ar):

- `POST /api/leads` — `nome`/`email` obrigatórios, `telefone` opcional,
  `visto` = título do resultado (≤ 80 caracteres), `respostas` objeto.
- `POST /api/agendamentos` — `nome`/`tipoConsulta` obrigatórios;
  `email`/`telefone`/`data`/`hora`/`metodoPagamento`/`valor` validados;
  `statusPagamento` nasce sempre `pendente` no servidor.
- `POST /api/login` (`{ senha }` → `{ token, expiraEm }`),
  `POST /api/logout`, `GET/DELETE /api/leads[/:id]`,
  `GET/PATCH/DELETE /api/agendamentos[/:id]` com header `x-admin-token`.
  O painel trata `pendente|pago|cancelado|reembolsado`.

O pagamento **não** é processado neste site: o formulário regista apenas
a preferência; dados de pagamento são enviados pela advogada depois de
confirmar o pedido.

## Deploy (quando for aprovado)

É uma SPA: o hosting tem de devolver `index.html` para as rotas do site
(`vercel.json` já traz o rewrite, excluindo `/api/`) **e** fazer proxy de
`/api` para a API atrás de HTTPS, ou definir `VITE_API_URL` para a origem
da API com CORS restrito. Publicar só o estático sem API deixa
agendamento/painel inoperacionais (com erro visível, sem dados perdidos
em silêncio).

## Por confirmar com a cliente (antes de publicar)

Conteúdo já presente no repo, **não verificado** nesta revisão e mantido
sem alterações por ser decisão da cliente:

- Estatísticas e credenciais exibidas (anos de experiência, famílias
  atendidas, taxa de aprovação, inscrição/conselho regional).
- Depoimentos nomeados e resultados neles descritos.
- Preços das consultas, métodos de pagamento e prazos estimados.
- Número de WhatsApp, fotografia e nome/identidade visual.
- Política de privacidade/RGPD para triagem e agendamento (minimização,
  retenção, consentimento) e regras de publicidade da advocacia.

## Estrutura

```
src/
├── components/   # Header, Hero, Services, About, EligibilityQuiz,
│                 # Testimonials, FAQ, Booking, Admin, Footer
├── lib/          # config (WhatsApp), api (base/erros), quiz e booking
│                 # (lógica pura testada)
├── App.tsx       # rotas (admin em lazy loading, 404 honesto)
└── main.tsx
test/             # node:test sobre src/lib
```

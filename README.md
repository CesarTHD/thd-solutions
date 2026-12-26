# THD Solutions: site e landing pages

Site institucional e páginas de destino para Google Ads. Vende integração de sistemas, desenvolvimento de software sob medida e automação de processos, com especialização em ERPs. Todos os CTAs comerciais levam ao WhatsApp.

| Rota | Uso |
|---|---|
| `/` | Página institucional |
| `/integracao-de-sistemas` | Anúncios de integração (sistemas, ERP, API) |
| `/desenvolvimento-de-software` | Anúncios de desenvolvimento (software/sistemas sob medida) |
| `/integracao-firebird` | Anúncios de integração com bancos Firebird e sistemas legados |
| `/automacao-de-processos` | Anúncios de automação (cobranças, notificações, n8n) |
| `/parceria-erp` | Prospecção de fornecedores de ERP e software houses |
| `/criacao-de-sites` | Anúncios para negócios locais (fora do menu e das soluções da página inicial) |
| `/blog` | Blog: listagem dos posts (no menu da página inicial e no rodapé) |
| `/blog/<slug>` | Post do blog (conteúdo escrito direto no código) |
| `/privacidade` | Política de privacidade |

**Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4 e Lucide React. Não há backend nem banco de dados. Todas as rotas são pré-renderizadas como estáticas.

## Executar localmente

Requer Node.js 20.9 ou superior.

```bash
npm install
cp .env.example .env.local   # ajuste o número do WhatsApp e os demais valores
npm run dev                  # http://localhost:3000
```

| Script | Função |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run typecheck` | Gera os tipos de rota e roda o `tsc` |
| `npm run lint` | ESLint |
| `npm run check` | typecheck + lint |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build (respeita a variável `PORT`) |

## Variáveis de ambiente

Todas estão documentadas em [.env.example](.env.example). Campos institucionais vazios (CNPJ, e-mail, LinkedIn) não aparecem no site: nunca preencha com valores de exemplo.

> Variáveis `NEXT_PUBLIC_*` são **embutidas no momento do build**. Se alterar alguma, gere um novo build ou faça um novo deploy.

| Variável | Obrigatória | Uso |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Sim | Número comercial, só dígitos (ex.: `5561999999999`) |
| `NEXT_PUBLIC_SITE_URL` | Sim (produção) | URL pública final: canonical, Open Graph, sitemap e robots |
| `NEXT_PUBLIC_COMPANY_NAME` | Recomendado | Nome da empresa (o padrão é um placeholder) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recomendado | E-mail corporativo (rodapé, política de privacidade, dados estruturados) |
| `NEXT_PUBLIC_CNPJ` | Recomendado | CNPJ formatado (rodapé, política de privacidade, dados estruturados) |
| `NEXT_PUBLIC_COMPANY_LEGAL_NAME` | Não | Razão social |
| `NEXT_PUBLIC_LINKEDIN_URL` | Recomendado | Página da empresa no LinkedIn |
| `NEXT_PUBLIC_GTM_ID` | Não | Google Tag Manager (modo recomendado) |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_GOOGLE_ADS_*_LABEL` | Não | Modo direto, sem GTM |
| `NEXT_PUBLIC_WHATSAPP_INCLUDE_ATTRIBUTION` | Não | Acrescenta a origem da campanha à mensagem do WhatsApp |

A configuração do rastreamento está em **[docs/TRACKING.md](docs/TRACKING.md)**: eventos, parâmetros, GTM, consentimento e conversões offline.

## Estrutura

```
src/
  app/                    rotas, layout, metadata, sitemap, robots, ícone, imagem OG
    privacidade/          política de privacidade (modelo LGPD)
  config/
    site.ts               nome, contatos, CNPJ, LinkedIn, localização, navegação, SEO
    services.ts           catálogo de serviços: rotas, rótulos e mensagens do WhatsApp
    pages.ts              rotas e page_type de cada página
    project-media.ts      situação (entregue/em desenvolvimento/demonstração), screenshots e vídeos dos projetos
    tracking.ts           IDs de rastreamento e modo (gtm | gtag | none)
  content/
    landing.ts            textos da página inicial e blocos compartilhados
    projects.ts           portfólio: problema, solução, funcionalidades e benefícios
    service-pages/        uma página de serviço por arquivo (+ shared.ts com o formato)
    blog/                 posts do blog (posts/<slug>.tsx) e registro (index.ts); imagens em components/blog/figures/
    types.ts              formato do conteúdo de cada seção
  components/
    layout/               Header, Footer, Logo, WhatsApp flutuante, ServiceLandingPage (modelo das LPs)
    sections/             uma seção da página por arquivo (recebem o conteúdo por props)
    projects/             galeria de screenshots com modal de ampliação
    forms/                formulário de diagnóstico
    cta/                  WhatsAppCta (link + evento)
    mockups/              mockups ilustrativos dos projetos
    analytics/            scripts de tags, banner de consentimento, captura de UTMs
    ui/                   Container, SectionHeading, Accordion, ícones
  lib/
    whatsapp.ts           construção de URLs e mensagens por origem
    lead-validation.ts    validação do formulário
    seo.ts                metadata por página (canonical, Open Graph, Twitter)
    tracking/             consentimento, atribuição e eventos
```

## Personalização

- **Textos**: página inicial em [src/content/landing.ts](src/content/landing.ts); portfólio em [src/content/projects.ts](src/content/projects.ts); páginas de serviço em [src/content/service-pages/](src/content/service-pages/).
- **Mensagens do WhatsApp**: mensagem padrão de cada serviço em [src/config/services.ts](src/config/services.ts); cada página define as mensagens dos seus CTAs no próprio conteúdo (`whatsappMessage`).
- **Dados institucionais** (CNPJ, e-mail, LinkedIn, WhatsApp, localização): [src/config/site.ts](src/config/site.ts) + variáveis de ambiente.
- **Nova página de serviço**: crie um arquivo em `src/content/service-pages/` (formato em `shared.ts`) e exporte-o no `index.ts`; crie a rota em `src/app/<slug>/page.tsx` usando `ServiceLandingPage`; registre a rota e o `page_type` em `src/config/pages.ts` e o serviço em `src/config/services.ts`. O sitemap é gerado a partir de `routes`.
- **Novo post do blog**: crie `src/content/blog/posts/<slug>.tsx` exportando `post` (formato em `src/content/blog/types.ts`; use um post existente como modelo) e inclua-o na lista de `src/content/blog/index.ts`. A listagem, a página estática, o sitemap e os dados estruturados são gerados automaticamente. No corpo, use as tags HTML comuns (`h2`, `p`, `ul`, `table`) e os blocos `Callout` e `InlinePostCta` de `src/components/blog/ArticleBlocks.tsx`. Para imagens, use as ilustrações prontas de `src/components/blog/figures/` (ou monte novas com as peças de `primitives.tsx`: `Figure`, `Flow`, `FlowNode`, `FlowArrow`, `BrowserFrame`) e, para telas reais, `Screenshot` com o arquivo em `public/`. Ilustrações com números inventados usam `kind="exemplo"`, que identifica os dados como fictícios na legenda. Não altere o slug de um post já publicado.
- **Cores**: tokens `navy`, `electric` e `whatsapp` em [src/app/globals.css](src/app/globals.css).
- **Logotipo**: arquivos em [public/brand/](public/brand/), componente [src/components/layout/Logo.tsx](src/components/layout/Logo.tsx), favicon em [src/app/icon.png](src/app/icon.png).
- **Situação dos projetos**: em [src/config/project-media.ts](src/config/project-media.ts), defina `status` como `"entregue"`, `"em_desenvolvimento"` ou `"demonstracao"`. Com `null` (padrão), nenhum selo é exibido.
- **Screenshots e vídeos reais dos projetos**: coloque os arquivos em `public/projects/cashback/`, `public/projects/campaigns/`, `public/projects/dashboard/` ou `public/projects/automation/` e registre-os em [src/config/project-media.ts](src/config/project-media.ts) (com largura e altura reais). Exemplo:
  ```ts
  cashback: {
    status: "entregue",
    screenshots: [{ src: "/projects/cashback/clientes.png", alt: "Tela de segmentação de clientes", width: 1600, height: 1000 }],
    video: { src: "/projects/cashback/demo.mp4", poster: "/projects/cashback/demo-poster.jpg", title: "Demonstração do cashback" },
  },
  ```
  Com screenshots, as imagens podem ser ampliadas em um modal. Enquanto a lista estiver vazia, a página exibe a ilustração da interface, identificada como tal. Use só telas reais e oculte dados de clientes.
- **Política de privacidade**: [src/app/privacidade/page.tsx](src/app/privacidade/page.tsx) é um modelo. Revise com a assessoria jurídica.

## Deploy na Railway

1. Suba o projeto para um repositório no GitHub.
2. Na Railway, clique em **New Project → Deploy from GitHub repo** e selecione o repositório.
3. Em **Variables**, cadastre as variáveis do `.env.example`. No mínimo: `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL` e `NEXT_PUBLIC_COMPANY_NAME`. A Railway disponibiliza as variáveis do serviço durante o build, que é quando os valores `NEXT_PUBLIC_*` são embutidos.
4. O arquivo [railway.json](railway.json) já define o build (`npm run build`), o start (`npm run start`) e o healthcheck em `/`. A Railway injeta `PORT`, que o `next start` usa automaticamente.
5. Em **Settings → Networking**, gere um domínio ou conecte o domínio próprio. Depois atualize `NEXT_PUBLIC_SITE_URL` e faça um novo deploy.

## Checklist antes de publicar

- [ ] Número do WhatsApp real configurado
- [ ] `NEXT_PUBLIC_SITE_URL` com o domínio final
- [ ] CNPJ, e-mail corporativo e LinkedIn configurados
- [ ] Situação de cada projeto definida em `project-media.ts`
- [ ] Funcionalidades e benefícios dos projetos revisados em `src/content/projects.ts`
- [ ] GTM atualizado com os novos nomes de eventos e testado no Preview (ver docs/TRACKING.md)
- [ ] Política de privacidade revisada
- [ ] Screenshots reais dos projetos
- [ ] Grupos de anúncio apontando para as páginas de serviço (tabela em docs/TRACKING.md)

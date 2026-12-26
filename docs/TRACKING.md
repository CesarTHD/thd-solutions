# Rastreamento: GTM, GA4 e Google Ads

Este documento explica como o site mede as interações e como configurar o Google Tag Manager, o GA4 e o Google Ads sem contar a mesma interação duas vezes.

## 1. Como funciona

| Peça | Arquivo | O que faz |
|---|---|---|
| Carregamento das tags | `src/components/analytics/TrackingScripts.tsx` | Define o Consent Mode v2 (tudo negado por padrão), reaplica a escolha salva do visitante e carrega o GTM **ou** o gtag.js. Nunca os dois. |
| Banner de consentimento | `src/components/analytics/ConsentBanner.tsx` | Aceitar / Recusar / Personalizar (Análise e Publicidade) |
| Consentimento | `src/lib/tracking/consent.ts` | Salva a escolha em `localStorage` (`lp_consent_v1`) e chama `gtag('consent','update')` |
| Atribuição | `src/lib/tracking/attribution.ts` | Captura UTMs, `gclid`, `gbraid`, `wbraid` e a primeira página da sessão |
| Eventos | `src/lib/tracking/events.ts` | Envia os eventos ao `dataLayer` (GTM) ou ao `gtag` (modo direto) e a conversão do Ads |
| CTAs | `src/components/cta/WhatsAppCta.tsx`, `src/components/cta/TrackedLink.tsx` | Links para o WhatsApp e links internos para páginas de serviço |
| Visualização de projetos | `src/components/analytics/TrackOnView.tsx` | Dispara `project_view` quando um projeto do portfólio fica visível |

### Modos

- **GTM (recomendado, ativo)**: o contêiner `GTM-WJSKRNDB` é o padrão em `src/config/tracking.ts`; `NEXT_PUBLIC_GTM_ID` o substitui, se definida. Os eventos vão para o `dataLayer` e o GA4 é configurado dentro do GTM.
- **Direto**: sem GTM, defina `NEXT_PUBLIC_GA4_ID` e/ou `NEXT_PUBLIC_GOOGLE_ADS_ID`. O gtag.js envia os eventos.
- Com o GTM definido, o modo direto é ignorado, para não carregar as tags duas vezes.

## 2. Conversão "Contato" do Google Ads (ativa no código)

O site envia diretamente ao Google Ads a conversão **Contato** (`AW-18596529457/MtqoCNzdosAdELGKwqNF`, valor 1 BRL) em **toda interação que abre o WhatsApp** (`destination = whatsapp`):

- `whatsapp_click`, `service_cta_click` e `partnership_cta_click` quando levam ao WhatsApp;
- `diagnostic_form_submit` (o envio do formulário abre o WhatsApp). Se `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` for definido, o formulário passa a usar essa outra conversão.

Links internos (`destination = service_page` ou `partnership_page`) e `project_view` **nunca** geram conversão.

A tag do Google Ads (`gtag/js?id=AW-18596529457`) é carregada ao lado do GTM, respeitando o Consent Mode. Os valores padrão ficam em `src/config/tracking.ts` e podem ser trocados por `NEXT_PUBLIC_GOOGLE_ADS_ID` e `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL`.

> **Não crie no GTM uma tag de conversão do Google Ads para esses eventos.** A conversão já sai do site; uma tag no GTM contaria cada clique duas vezes.

## 3. Páginas

| Rota | `page_type` | Serviço (`service`) |
|---|---|---|
| `/` | `home` | id da solução clicada |
| `/integracao-de-sistemas` | `lp_integracao` | `integracao` |
| `/desenvolvimento-de-software` | `lp_desenvolvimento` | `desenvolvimento` |
| `/integracao-firebird` | `lp_firebird` | `firebird` |
| `/automacao-de-processos` | `lp_automacao` | `automacao` |
| `/parceria-erp` | `lp_parceria` | `parceria` |
| `/criacao-de-sites` | `lp_sites` | `sites` |
| `/blog` | `blog` | — |
| `/blog/<slug>` | `blog_post` | serviço do post (`service` em `src/content/blog/posts/<slug>.tsx`) |
| `/privacidade` | `privacidade` | — |

## 4. Eventos

Cada interação dispara **um único** evento. Cliques repetidos no mesmo botão dentro de 1,5 s são descartados.

| Evento | Quando dispara | `destination` | `intent_level` | Conversão Ads |
|---|---|---|---|---|
| `whatsapp_click` | CTAs genéricos de contato: header, hero, faixa do meio da página, seção de exemplos, Sobre, CTA final, botão flutuante (desktop), barra fixa (celular), atalho do formulário, rodapé | `whatsapp` | `click_intent` | Sim |
| `service_cta_click` | CTA ligado a um serviço: "Falar sobre esta solução" (cards), "Conversar sobre uma solução semelhante" (portfólio) | `whatsapp` | `click_intent` | Sim |
| `service_cta_click` | Link para página de serviço: "Ver página do serviço", links da seção de exemplos e do rodapé | `service_page` | `navigation` | Não |
| `partnership_cta_click` | CTAs de parceria (bloco de parceria e **todos** os CTAs da página `/parceria-erp`) | `whatsapp` | `click_intent` | Sim |
| `partnership_cta_click` | Link "Ver como funciona a parceria" e link do rodapé | `partnership_page` | `navigation` | Não |
| `diagnostic_form_submit` | Formulário de diagnóstico validado, logo antes de abrir o WhatsApp | `whatsapp` | `form_intent` | Sim (rótulo próprio, se configurado) |
| `project_view` | Projeto do portfólio ao menos 50% visível (1x por projeto por carregamento) | — | `view` | **Não** |

O envio do formulário gera **apenas** `diagnostic_form_submit`, nunca `whatsapp_click`.

### Parâmetros

| Parâmetro | Exemplo | Observação |
|---|---|---|
| `page_path` | `/integracao-firebird` | Caminho sem query string (a URL pode conter o gclid) |
| `page_type` | `lp_firebird` | Ver seção 3 |
| `service` | `firebird`, `parceria`, `integracao` | Serviço da página ou da solução clicada; no formulário, o assunto escolhido |
| `cta_position` | `hero`, `header`, `meio_pagina`, `solucoes`, `exemplos`, `portfolio`, `sobre`, `parcerias`, `formulario`, `formulario_atalho`, `cta_final`, `botao_flutuante`, `barra_mobile`, `footer`, `blog_meio`, `blog_final` | Posição do CTA na página |
| `button_id` | `hero_especialista`, `solucao_integracao`, `projeto_cashback_cta` | Identificação do elemento |
| `destination` | `whatsapp`, `service_page`, `partnership_page` | Para onde o clique leva |
| `intent_level` | `view`, `navigation`, `click_intent`, `form_intent` | Força do sinal |
| `lead_type` | `empresa`, `software_house` | Quando aplicável |
| `campaign_origin` | `google_ads`, `google / cpc`, `direto_ou_organico` | Origem resumida da visita |
| `landing_page` | `/integracao-firebird` | Primeira página vista na sessão: mostra qual página de anúncio trouxe o visitante |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` | `google`, `cpc`… | Preservados durante toda a navegação |
| `has_gclid`, `has_gbraid`, `has_wbraid` | `true` | Os valores dos identificadores **não** são enviados nos eventos |
| `button_location`, `section`, `solution_category` | — | **Obsoletos.** Cópias de `cta_position` e `service`, mantidas para não quebrar variáveis já criadas no GTM |

**Dados pessoais não são enviados.** Nome, sistema informado e necessidade descrita vão só para a mensagem do WhatsApp.

### Preservação de UTMs e identificadores

- Ao entrar no site, UTMs e `gclid`/`gbraid`/`wbraid` são guardados no `sessionStorage` e acompanham todos os eventos da visita, em qualquer página.
- Com consentimento de publicidade, também ficam no `localStorage` por até 90 dias.
- O Consent Mode usa `url_passthrough`, que preserva os identificadores de clique na navegação mesmo sem cookies.

## 5. Clique, formulário e lead recebido

A página mede **intenção**. Ela não sabe se a mensagem foi enviada no WhatsApp nem se virou uma oportunidade.

| Nível | O que significa | Onde é medido |
|---|---|---|
| Clique para o WhatsApp | A pessoa clicou. Pode desistir antes de enviar. | `whatsapp_click`, `service_cta_click`, `partnership_cta_click` com `destination = whatsapp` |
| Envio do formulário | A pessoa descreveu a necessidade e foi levada ao WhatsApp com a mensagem pronta. Sinal mais forte disponível na página. | `diagnostic_form_submit` |
| Lead recebido | A mensagem chegou ao WhatsApp comercial. | **Fora da página**: registro manual ou CRM |
| Lead qualificado / venda | O contato tem perfil para proposta ou fechou negócio. | **Fora da página**: importado no Google Ads como conversão offline |

### Registrar leads recebidos (recomendado)

1. Ative `NEXT_PUBLIC_WHATSAPP_INCLUDE_ATTRIBUTION=true`. Toda mensagem passa a terminar com um código como `Ref.: google / cpc / firebird` (sem dados pessoais).
2. Quando a mensagem chegar, registre em uma planilha ou CRM: data, código `Ref.`, serviço e se o contato é qualificado.
3. No Google Ads, crie uma ação **Importação → Conversões de cliques** e importe os leads qualificados periodicamente. Com poucos leads, o código `Ref.` já permite avaliar cada campanha.

## 6. Configurar o GTM

> **Migração:** se o contêiner já tinha acionadores para `lead_form_submit`, `solution_click` ou `partnership_click`, troque-os pelos novos nomes abaixo. As variáveis antigas (`button_location`, `section`, `solution_category`) continuam recebendo valores.

### 6.1 Variáveis

**Variáveis → Nova → Variável da camada de dados**, uma para cada parâmetro: `page_path`, `page_type`, `service`, `cta_position`, `button_id`, `destination`, `intent_level`, `lead_type`, `campaign_origin`, `landing_page`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`.

### 6.2 Acionadores (Evento personalizado)

| Nome | Nome do evento | Regex |
|---|---|---|
| CE - diagnostic_form_submit | `diagnostic_form_submit` | não |
| CE - CTAs | `whatsapp_click\|service_cta_click\|partnership_cta_click` | sim |
| CE - project_view | `project_view` | não |

Para relatórios só de cliques que abrem o WhatsApp, adicione ao acionador "CE - CTAs" a condição `destination` igual a `whatsapp`.

### 6.3 Tags

| Tag | Tipo | Acionador |
|---|---|---|
| Tag do Google (GA4) | Tag do Google, ID do fluxo do GA4 (`G-...`) | Initialization – All Pages |
| GA4 - eventos | Evento do GA4, nome `{{Event}}`, parâmetros da seção 6.1 | Os três acionadores acima |
| Vinculador de conversões | Conversion Linker | All Pages |

Não crie tags de conversão do Ads no GTM para esses eventos (ver seção 2).

### 6.4 GA4

- Em **Admin → Definições personalizadas**, crie dimensões de evento para `service`, `cta_position`, `page_type`, `destination`, `campaign_origin` e `landing_page`.
- Marque `diagnostic_form_submit` como **evento principal (key event)**. Os cliques podem ser marcados também, como secundários.
- Mantenha ativa em **Fluxo de dados → Medição otimizada** a opção "Mudanças de página com base em eventos do histórico do navegador", para registrar a navegação entre páginas.

### 6.5 Consentimento e publicação

1. **Admin → Configurações do contêiner → Ativar visão geral do consentimento.**
2. Teste no **Preview** (Tag Assistant) e confira que cada interação dispara **um** evento.
3. Publique o contêiner.

## 7. Configurar o Google Ads

1. **Metas → Conversões**: mantenha a ação **Contato** (já usada pelo site) com contagem **Uma**.
2. Para medir o formulário à parte: crie uma ação "Enviar formulário de lead", contagem **Uma**, copie o rótulo para `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` e gere um novo build.
3. URLs finais por grupo de anúncios:

| Intenção de pesquisa | URL final |
|---|---|
| Integração de sistemas, ERP, API | `https://www.thdsolutions.com.br/integracao-de-sistemas` |
| Software/sistemas sob medida, desenvolvimento de API | `https://www.thdsolutions.com.br/desenvolvimento-de-software` |
| Integração Firebird, sistema legado | `https://www.thdsolutions.com.br/integracao-firebird` |
| Automação de processos, cobrança WhatsApp, n8n | `https://www.thdsolutions.com.br/automacao-de-processos` |
| Software house, white label, parceria ERP | `https://www.thdsolutions.com.br/parceria-erp` |
| Criação de sites, site para clínica/empresa | `https://www.thdsolutions.com.br/criacao-de-sites` |

4. Mantenha a **codificação automática** (auto-tagging) ativa. Se usar UTMs, coloque-as no "Sufixo do URL final", por exemplo: `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={adgroupid}&utm_term={keyword}`.

### Evitar contagem dupla: resumo

- Só um carregador de tags: GTM **ou** gtag direto (o site garante isso).
- Nenhuma tag de conversão do Ads no GTM para os eventos do site.
- O formulário gera só `diagnostic_form_submit`.
- Links internos e `project_view` não são conversão.
- Cliques repetidos em 1,5 s são descartados no próprio site.
- Contagem **Uma** nas ações de conversão.
- Não importe eventos do GA4 para o Ads se já usa a conversão enviada pelo site para os mesmos cliques.

## 8. Consentimento

- Padrão: `analytics_storage`, `ad_storage`, `ad_user_data` e `ad_personalization` ficam como `denied`. Também ficam ativos `ads_data_redaction` e `url_passthrough`.
- Sem consentimento, as tags do Google enviam apenas pings sem cookies (modelagem do Consent Mode).
- Para refazer a escolha durante os testes, rode `localStorage.removeItem('lp_consent_v1')` no console.

## 9. Testar

1. Abra `/integracao-firebird?utm_source=google&utm_medium=cpc&utm_campaign=teste&gclid=abc`.
2. Clique em alguns CTAs, navegue para outra página e clique de novo.
3. No console: `dataLayer.filter(e => e.event)`. Cada clique deve aparecer uma vez, com `utm_campaign: "teste"`, `landing_page: "/integracao-firebird"` e `campaign_origin: "google_ads"`.
4. Conversões enviadas: `dataLayer.filter(e => e[0] === 'event' && e[1] === 'conversion')`. Deve haver uma por clique que abriu o WhatsApp e nenhuma para links internos.
5. Confira que nenhum evento contém nome, sistema ou descrição digitados no formulário.

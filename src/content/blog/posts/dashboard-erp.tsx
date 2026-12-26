import Link from "next/link";
import { blogPostPath, routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { Callout, InlinePostCta } from "@/components/blog/ArticleBlocks";
import { ErpDataPipeline, ManualVsAutomatic } from "@/components/blog/figures/dashboard";
import { Screenshot } from "@/components/blog/figures/primitives";
import type { BlogPost } from "../types";

const slug = "dashboard-erp";
const brand = siteConfig.name;

function Content() {
  return (
    <>
      <p>
        O ERP guarda quase tudo o que acontece na empresa: cada venda, nota fiscal, título a receber e movimentação de
        estoque. Mesmo assim, é comum o gestor não conseguir responder rápido a perguntas simples, como &ldquo;qual foi a
        margem do mês por linha de produto?&rdquo; ou &ldquo;quais clientes pararam de comprar?&rdquo;. A informação
        está lá, mas presa em relatórios que precisam ser exportados, cruzados e formatados à mão.
      </p>
      <p>
        Um <strong>dashboard conectado ao ERP</strong> resolve esse problema: os indicadores são calculados direto da base
        do sistema e se atualizam sozinhos. Neste artigo, você vai ver as formas de fazer essa conexão, os cuidados para
        não prejudicar o sistema e como planejar o projeto.
      </p>
      <p>
        Se você ainda está se familiarizando com o assunto, comece pelo guia{" "}
        <Link href={blogPostPath("o-que-e-dashboard")}>o que é dashboard e como fazer um</Link>.
      </p>

      <h2 id="por-que">Por que os relatórios do ERP não bastam</h2>
      <p>Os ERPs foram feitos para registrar operações, não para analisá-las. Por isso, alguns sinais são muito comuns:</p>
      <ul>
        <li>O relatório existe, mas mostra um período por vez e não compara com a meta nem com o mês anterior.</li>
        <li>Para cruzar vendas com financeiro, alguém exporta dois relatórios e junta tudo no Excel.</li>
        <li>Cada pessoa tem a própria planilha, e os números nunca batem na reunião.</li>
        <li>O fornecedor do ERP cobra caro, ou demora meses, para criar um relatório novo.</li>
        <li>Os números só ficam prontos dias depois do fechamento, quando já não dá para corrigir o rumo.</li>
      </ul>
      <p>
        Se a sua empresa passa por pelo menos dois desses pontos, um dashboard conectado ao ERP tende a se pagar só com
        as horas que deixam de ser gastas montando relatórios.
      </p>

      <ManualVsAutomatic />

      <h2 id="formas">3 formas de levar os dados do ERP para um dashboard</h2>

      <h3>1. Exportar relatórios e importar no painel</h3>
      <p>
        O caminho mais simples: o ERP gera um arquivo (Excel ou CSV) e o painel lê esse arquivo. Serve para validar
        quais indicadores importam, mas mantém o trabalho manual e o risco de alguém esquecer de atualizar. Algumas
        empresas automatizam a exportação, o que já ajuda bastante.
      </p>

      <h3>2. Usar a API ou o conector do ERP</h3>
      <p>
        ERPs em nuvem costumam oferecer uma API, um canal oficial para outros sistemas consultarem os dados. É uma forma
        segura e documentada, mas nem sempre todas as informações estão disponíveis, e há limites de consultas por
        minuto. Para um painel com histórico de vários anos, a API costuma ser usada para carregar os dados aos poucos em
        uma base própria do dashboard.
      </p>

      <h3>3. Ler direto do banco de dados do ERP</h3>
      <p>
        Em ERPs instalados no servidor da empresa, os dados ficam em um banco como SQL Server, Firebird, PostgreSQL,
        MySQL ou Oracle. Ler direto do banco dá acesso a todas as informações, inclusive as que nenhum relatório mostra,
        e funciona mesmo quando o ERP não tem API. É o caminho mais completo, desde que feito com os cuidados da próxima
        seção.
      </p>

      <table>
        <thead>
          <tr>
            <th>Forma</th>
            <th>Atualização</th>
            <th>Quando usar</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Exportação de relatórios</td>
            <td>Manual ou agendada</td>
            <td>Para validar os indicadores antes de investir</td>
          </tr>
          <tr>
            <td>API do ERP</td>
            <td>Automática, com limites</td>
            <td>ERPs em nuvem com API completa</td>
          </tr>
          <tr>
            <td>Banco de dados</td>
            <td>Automática</td>
            <td>ERPs instalados localmente, sistemas sem API ou quando a API não traz o que você precisa</td>
          </tr>
        </tbody>
      </table>

      <h2 id="cuidados">Cuidados para não prejudicar o ERP</h2>
      <p>
        O ERP é o coração da operação. Um dashboard mal conectado pode deixar o sistema lento justamente no horário de
        pico do faturamento. Estes cuidados evitam o problema:
      </p>

      <ErpDataPipeline />
      <ul>
        <li>
          <strong>Acesso somente leitura:</strong> o dashboard usa um usuário do banco que só consegue consultar, nunca
          alterar ou apagar dados.
        </li>
        <li>
          <strong>Base intermediária para análise:</strong> em vez de cada gráfico consultar o ERP a todo momento, os
          dados são copiados periodicamente para uma base própria do painel, já organizados para análise. O ERP é
          consultado poucas vezes, e o painel fica mais rápido.
        </li>
        <li>
          <strong>Carga incremental:</strong> a cada atualização, só os registros novos ou alterados são lidos, e não o
          histórico inteiro.
        </li>
        <li>
          <strong>Horários e frequência adequados:</strong> nem todo indicador precisa ser atualizado a cada minuto. Um
          painel estratégico pode ser atualizado de hora em hora; um painel de expedição, com mais frequência.
        </li>
        <li>
          <strong>Proteção dos dados:</strong> dados de clientes são dados pessoais. O painel deve ter login, cada pessoa
          vê só o que precisa, e o acesso ao servidor deve ser feito por conexão segura, sem expor o banco na internet.
        </li>
      </ul>

      <Callout type="atencao" title="Atualizações do ERP podem mudar a estrutura do banco">
        <p>
          Quando o fornecedor atualiza o sistema, tabelas e campos podem mudar. Um projeto bem feito isola as consultas
          em um ponto só e monitora a atualização do painel, para que uma mudança no ERP seja percebida e corrigida
          rápido, antes que alguém tome uma decisão com números errados.
        </p>
      </Callout>

      <h2 id="indicadores">Indicadores que costumam sair do ERP</h2>
      <ul>
        <li>
          <strong>Vendas:</strong> faturamento por período, vendedor, produto, cliente e região; ticket médio; curva ABC
          de produtos e clientes.
        </li>
        <li>
          <strong>Financeiro:</strong> contas a receber e a pagar por vencimento, inadimplência, fluxo de caixa projetado e
          DRE gerencial.
        </li>
        <li>
          <strong>Estoque:</strong> itens abaixo do mínimo, cobertura de estoque em dias, produtos sem giro e valor
          parado.
        </li>
        <li>
          <strong>Compras:</strong> pedidos em aberto, prazos de fornecedores e variação de custo.
        </li>
        <li>
          <strong>Clientes:</strong> clientes inativos há mais de X dias, frequência de compra e recompra.
        </li>
      </ul>

      <Screenshot
        src="/projects/cashback/dashboard.png"
        alt="Painel com vendas no período, quantidade de vendas, ticket médio, clientes compradores, gráfico de evolução de vendas por dia e insights do período"
        width={1903}
        height={954}
        caption={`Painel da plataforma de cashback desenvolvida pela ${brand}: vendas lidas direto do ERP, ticket médio, recompra, evolução por dia e insights automáticos do período.`}
      />

      <InlinePostCta
        slug={slug}
        service="desenvolvimento"
        text="Seu ERP tem os dados, mas não mostra os números que você precisa?"
        label="Falar sobre o meu ERP"
        message={`Olá! Li o artigo sobre dashboard com dados do ERP no site da ${brand} e gostaria de conversar sobre indicadores para a minha empresa.`}
      />

      <h2 id="ferramenta">Power BI ou dashboard sob medida?</h2>
      <p>
        O Power BI é uma ótima ferramenta de visualização, e muitas vezes é a escolha certa. Ele funciona melhor quando
        os dados já chegam organizados e quando os usuários estão dentro da empresa. Um dashboard sob medida tende a ser
        a melhor opção quando:
      </p>
      <ul>
        <li>o painel será acessado por muitos usuários, por clientes ou por representantes externos;</li>
        <li>as regras de cálculo são específicas do negócio e mudam com frequência;</li>
        <li>o painel precisa ter ações, como enviar uma cobrança ou aprovar um pedido, e não só exibir números;</li>
        <li>você quer o painel dentro do seu próprio sistema ou portal, com a sua marca.</li>
      </ul>
      <p>
        Nos dois casos, o trabalho mais importante é o mesmo: conectar o ERP com segurança e organizar os dados. Essa
        etapa pode alimentar o Power BI hoje e um painel próprio amanhã.
      </p>

      <h2 id="planejamento">Como planejar o projeto</h2>
      <ol>
        <li>
          <strong>Liste as decisões que o painel deve apoiar</strong> e os indicadores ligados a cada uma.
        </li>
        <li>
          <strong>Mapeie o ERP:</strong> nome do sistema, onde está instalado (servidor próprio ou nuvem), qual banco de
          dados usa e se existe API.
        </li>
        <li>
          <strong>Defina como cada número é calculado</strong>, com o financeiro e o comercial juntos. Isso evita
          discussões depois.
        </li>
        <li>
          <strong>Comece por um painel</strong>, valide os números com os relatórios do ERP e só então expanda para outras
          áreas.
        </li>
      </ol>

      <Callout type="resumo">
        <ul>
          <li>Os dados que a gestão precisa geralmente já estão no ERP; falta organizá-los.</li>
          <li>Exportação, API e leitura do banco são os três caminhos; o banco é o mais completo.</li>
          <li>Acesso somente leitura, base intermediária e carga incremental protegem o sistema.</li>
          <li>Comece pequeno, valide os números e depois amplie.</li>
        </ul>
      </Callout>

      <p>
        A {brand} desenvolve dashboards conectados a ERPs, inclusive sistemas com banco Firebird e sem integração
        nativa. Conheça os serviços de <Link href={routes.desenvolvimento}>desenvolvimento de software</Link> e de{" "}
        <Link href={routes.firebird}>integração com Firebird</Link>.
      </p>
    </>
  );
}

export const post: BlogPost = {
  slug,
  title: "Dashboard ERP: como ter indicadores direto do sistema, sem exportar planilhas",
  seoTitle: "Dashboard ERP: Indicadores Direto do Sistema, sem Planilhas",
  description:
    "Como conectar um dashboard ao ERP: exportação, API ou banco de dados, cuidados para não deixar o sistema lento e quais indicadores acompanhar.",
  category: "Dashboards e dados",
  keywords: ["dashboard erp", "dashboard com dados do erp", "indicadores erp", "power bi erp", "relatórios erp", "bi para pequenas empresas"],
  publishedAt: "2026-12-26",
  readingMinutes: 8,
  service: "desenvolvimento",
  cta: {
    title: "Quer ver os números do seu ERP em um painel atualizado sozinho?",
    text: "Diga qual ERP você usa e quais indicadores fazem falta. Avaliamos o melhor jeito de conectar o painel sem afetar o sistema.",
    label: "Conversar sobre o meu ERP",
    whatsappMessage: `Olá! Li o artigo sobre dashboard com dados do ERP no site da ${brand} e gostaria de um painel com os dados do meu sistema.`,
  },
  Content,
};

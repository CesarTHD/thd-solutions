import Link from "next/link";
import { blogPostPath, routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { Callout, InlinePostCta } from "@/components/blog/ArticleBlocks";
import { DashboardAnatomy, DashboardTypes, ReportVsDashboard } from "@/components/blog/figures/dashboard";
import type { BlogPost } from "../types";

const slug = "o-que-e-dashboard";
const brand = siteConfig.name;

function Content() {
  return (
    <>
      <p>
        Toda empresa tem números importantes: vendas do mês, contas a receber, estoque parado, pedidos atrasados. O
        problema quase nunca é a falta de dados. É que eles ficam espalhados em relatórios do sistema, planilhas e
        mensagens, e reunir tudo leva tempo demais. Quando o número chega à mesa do gestor, a decisão já precisava ter
        sido tomada.
      </p>
      <p>
        O dashboard existe para resolver isso. Neste guia, você vai entender o que é um dashboard, quais tipos existem,
        quais indicadores acompanhar e como montar o primeiro painel da sua empresa sem transformar o projeto em um
        quebra-cabeça.
      </p>

      <h2 id="o-que-e">O que é dashboard</h2>
      <p>
        <strong>Dashboard é um painel visual que reúne, em uma única tela, os indicadores mais importantes de um
        negócio ou de uma área.</strong> A palavra vem do inglês e significa &ldquo;painel de instrumentos&rdquo;, como o
        de um carro: você não precisa abrir o motor para saber a velocidade, o nível de combustível e se algo está
        errado. Basta olhar.
      </p>
      <p>
        Na empresa, funciona do mesmo jeito. Em vez de abrir cinco relatórios e cruzar planilhas, o gestor vê em
        segundos o faturamento do dia, a meta do mês, a inadimplência e os pedidos pendentes, com gráficos e alertas que
        mostram o que merece atenção.
      </p>

      <DashboardAnatomy />

      <h3>Dashboard é diferente de relatório</h3>
      <p>
        O relatório responde a uma pergunta detalhada, geralmente sobre o passado: &ldquo;quais notas foram emitidas em
        março?&rdquo;. O dashboard mostra a situação atual de forma resumida e ajuda a perceber rápido quando algo foge
        do normal. Os dois se complementam: o painel aponta o problema, e o relatório ajuda a investigar a causa.
      </p>

      <ReportVsDashboard />

      <h2 id="para-que-serve">Para que serve um dashboard na prática</h2>
      <ul>
        <li>
          <strong>Decidir mais rápido:</strong> o número está disponível na hora, não no fim do mês.
        </li>
        <li>
          <strong>Acabar com o relatório montado à mão:</strong> se alguém exporta dados, cola em planilha e formata
          toda semana, esse tempo pode ser economizado.
        </li>
        <li>
          <strong>Ter uma única versão dos números:</strong> comercial, financeiro e diretoria olham para a mesma fonte,
          sem discutir qual planilha está certa.
        </li>
        <li>
          <strong>Perceber problemas cedo:</strong> uma queda nas vendas de um produto ou um aumento de atrasos aparece
          no painel antes de virar prejuízo.
        </li>
        <li>
          <strong>Acompanhar metas:</strong> a equipe sabe quanto falta para bater o objetivo do mês.
        </li>
      </ul>

      <h2 id="tipos">Tipos de dashboard</h2>
      <p>Existem três tipos principais, e cada um atende a um público diferente:</p>
      <table>
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Para quem</th>
            <th>O que mostra</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Estratégico</strong>
            </td>
            <td>Diretoria e sócios</td>
            <td>Faturamento, margem, crescimento, metas anuais. Atualização diária ou semanal costuma bastar.</td>
          </tr>
          <tr>
            <td>
              <strong>Tático</strong>
            </td>
            <td>Gerentes de área</td>
            <td>Desempenho de vendedores, produtos, regiões, contas a pagar e a receber.</td>
          </tr>
          <tr>
            <td>
              <strong>Operacional</strong>
            </td>
            <td>Equipe do dia a dia</td>
            <td>Pedidos do dia, separação, entregas, chamados em aberto. Precisa de atualização frequente.</td>
          </tr>
        </tbody>
      </table>

      <DashboardTypes />

      <h2 id="indicadores">Exemplos de indicadores por área</h2>
      <p>
        Um bom dashboard não mostra tudo. Mostra o que ajuda alguém a tomar uma decisão. Estes são indicadores comuns em
        pequenas e médias empresas:
      </p>
      <h3>Comercial</h3>
      <ul>
        <li>Faturamento do dia, da semana e do mês comparado com a meta</li>
        <li>Ticket médio e quantidade de pedidos</li>
        <li>Vendas por vendedor, produto, cliente ou região</li>
        <li>Clientes que deixaram de comprar</li>
      </ul>
      <h3>Financeiro</h3>
      <ul>
        <li>Contas a receber e a pagar nos próximos dias</li>
        <li>Inadimplência e títulos vencidos</li>
        <li>Fluxo de caixa projetado</li>
        <li>Margem por produto ou por linha</li>
      </ul>
      <h3>Estoque e operação</h3>
      <ul>
        <li>Itens abaixo do estoque mínimo</li>
        <li>Produtos parados há muito tempo</li>
        <li>Pedidos atrasados ou aguardando faturamento</li>
        <li>Prazo médio de entrega</li>
      </ul>

      <Callout type="dica" title="Comece pelas perguntas, não pelos gráficos">
        <p>
          Antes de escolher qualquer ferramenta, liste as perguntas que você faz toda semana. &ldquo;Quanto vendemos
          ontem?&rdquo;, &ldquo;quem está devendo?&rdquo;, &ldquo;o que precisa ser comprado?&rdquo;. Cada pergunta
          vira um indicador. Se um gráfico não responde a nenhuma pergunta, ele pode sair do painel.
        </p>
      </Callout>

      <h2 id="como-fazer">Como fazer um dashboard em 6 passos</h2>
      <ol>
        <li>
          <strong>Defina quem vai usar o painel.</strong> Um dashboard para a diretoria é diferente de um painel para o
          time de expedição. Comece por um público só.
        </li>
        <li>
          <strong>Escolha de 5 a 10 indicadores.</strong> Use as perguntas da etapa anterior. Mais do que isso costuma
          poluir a tela e esconder o que importa.
        </li>
        <li>
          <strong>Descubra de onde vêm os dados.</strong> Na maioria das empresas, a fonte principal é o ERP: vendas,
          financeiro e estoque já estão lá. Outras fontes comuns são loja virtual, CRM e planilhas de metas.
        </li>
        <li>
          <strong>Garanta a atualização automática.</strong> Esse é o ponto que separa um dashboard útil de uma
          planilha bonita. Se alguém precisa exportar e colar dados para atualizar o painel, o trabalho manual continua,
          e o painel fica desatualizado na primeira semana corrida.
        </li>
        <li>
          <strong>Desenhe o painel do geral para o detalhe.</strong> Os números principais ficam no topo, em destaque. Os
          gráficos de evolução e os detalhamentos ficam abaixo. Use cores para sinalizar o que está fora da meta, não
          para enfeitar.
        </li>
        <li>
          <strong>Valide com quem usa e ajuste.</strong> Confira os números com os relatórios do sistema nas primeiras
          semanas. Pergunte aos usuários o que falta e o que ninguém olha.
        </li>
      </ol>

      <InlinePostCta
        slug={slug}
        service="desenvolvimento"
        text="Quer um dashboard que se atualiza sozinho com os dados do seu sistema?"
        label="Conversar sobre meu dashboard"
        message={`Olá! Li o artigo sobre dashboards no site da ${brand} e gostaria de conversar sobre um dashboard para a minha empresa.`}
      />

      <h2 id="ferramentas">Ferramentas para criar dashboards</h2>
      <p>Não existe ferramenta certa para todos os casos. O que muda é o volume de dados, a frequência de atualização e quem vai manter o painel:</p>
      <ul>
        <li>
          <strong>Excel ou Google Planilhas:</strong> bons para começar e validar quais indicadores importam. O limite
          aparece quando os dados precisam ser copiados à mão e o arquivo fica pesado.
        </li>
        <li>
          <strong>Power BI e Looker Studio:</strong> ferramentas de BI (business intelligence) com muitos gráficos
          prontos. Funcionam bem quando os dados já estão organizados e acessíveis. O desafio costuma ser conectar a
          ferramenta ao banco do ERP de forma segura e manter a atualização funcionando.
        </li>
        <li>
          <strong>Dashboard sob medida:</strong> um painel web desenvolvido para a empresa, com acesso por login, regras
          de negócio próprias e dados lidos direto do sistema. Faz sentido quando o painel precisa ser usado por muita
          gente, por clientes ou fornecedores, ou quando as ferramentas prontas não chegam aos dados.
        </li>
      </ul>
      <p>
        Em qualquer opção, a parte mais trabalhosa raramente é o gráfico. É levar os dados certos, limpos e atualizados
        até ele. Falamos sobre isso em detalhes no artigo sobre{" "}
        <Link href={blogPostPath("dashboard-erp")}>dashboard com dados do ERP</Link>.
      </p>

      <h2 id="erros">Erros comuns ao montar um dashboard</h2>
      <ul>
        <li>
          <strong>Colocar indicadores demais.</strong> Se tudo está em destaque, nada está.
        </li>
        <li>
          <strong>Depender de atualização manual.</strong> O painel envelhece rápido e as pessoas param de confiar nele.
        </li>
        <li>
          <strong>Não definir como cada número é calculado.</strong> &ldquo;Faturamento&rdquo; inclui devoluções? Considera
          a data do pedido ou da nota? Sem essa definição, cada área chega a um número diferente.
        </li>
        <li>
          <strong>Mostrar números sem referência.</strong> R$ 80 mil de vendas é bom ou ruim? Compare com a meta, com o
          mês anterior ou com o mesmo período do ano passado.
        </li>
        <li>
          <strong>Ignorar o celular.</strong> Muitos gestores consultam os números fora do escritório. O painel precisa
          ser legível em uma tela pequena.
        </li>
      </ul>

      <h2 id="inteligencia-de-dados">Dashboard e inteligência de dados</h2>
      <p>
        O dashboard é a parte visível de algo maior, que muitas vezes se chama inteligência de dados ou business
        intelligence: o processo de coletar, organizar e analisar as informações da empresa para apoiar decisões. Na
        prática, para uma empresa de pequeno ou médio porte, isso significa três coisas: dados confiáveis, cálculos
        padronizados e acesso fácil aos números. O painel é a forma mais direta de entregar as três.
      </p>

      <Callout type="resumo">
        <ul>
          <li>Dashboard é um painel que reúne os indicadores mais importantes em uma única tela.</li>
          <li>Comece pelas perguntas que você faz toda semana e escolha poucos indicadores.</li>
          <li>A atualização automática é o que torna o painel útil no dia a dia.</li>
          <li>Na maioria das empresas, os dados principais já estão no ERP.</li>
        </ul>
      </Callout>

      <p>
        Na {brand}, desenvolvemos dashboards conectados aos sistemas que a empresa já usa, inclusive ERPs sem
        integração nativa. Veja como funciona na página de{" "}
        <Link href={routes.desenvolvimento}>desenvolvimento de software sob medida</Link>.
      </p>
    </>
  );
}

export const post: BlogPost = {
  slug,
  title: "O que é dashboard e como fazer um para a sua empresa",
  seoTitle: "O que é Dashboard e Como Fazer um para a sua Empresa",
  description:
    "Entenda o que é dashboard, os tipos, os indicadores mais usados por área e o passo a passo para montar um painel que se atualiza sozinho.",
  category: "Dashboards e dados",
  keywords: ["o que é dashboard", "como fazer dashboard", "dashboard", "dashboard empresarial", "indicadores de gestão", "inteligência de dados"],
  publishedAt: "2026-12-26",
  readingMinutes: 8,
  service: "desenvolvimento",
  cta: {
    title: "Quer os números da sua empresa em um painel atualizado automaticamente?",
    text: "Conte quais indicadores você acompanha hoje e de onde vêm os dados. Indicamos o caminho mais simples para o seu caso.",
    label: "Conversar sobre um dashboard",
    whatsappMessage: `Olá! Li o artigo sobre dashboards no site da ${brand} e gostaria de conversar sobre um painel de indicadores para a minha empresa.`,
  },
  Content,
};

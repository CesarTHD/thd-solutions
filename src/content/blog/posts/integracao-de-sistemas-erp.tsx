import Link from "next/link";
import { blogPostPath, routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { Callout, InlinePostCta } from "@/components/blog/ArticleBlocks";
import { BeforeAfterIntegration, IntegrationMethods, OrderIntegrationFlow } from "@/components/blog/figures/integracao";
import type { BlogPost } from "../types";

const slug = "integracao-de-sistemas-erp";
const brand = siteConfig.name;

function Content() {
  return (
    <>
      <p>
        A maioria das empresas não usa um sistema só. Há o ERP, a loja virtual, o marketplace, o CRM, o sistema do banco,
        o WhatsApp e algumas planilhas que &ldquo;ninguém pode mexer&rdquo;. Quando esses sistemas não conversam, alguém
        faz a ponte à mão: digita pedidos da loja no ERP, atualiza estoque em dois lugares, copia dados de clientes de um
        sistema para o outro.
      </p>
      <p>
        A <strong>integração de sistemas</strong> elimina essa ponte manual. Neste artigo, você vai entender quais são
        as formas de integrar o ERP a outras ferramentas, o que fazer quando o sistema não tem API e quais cuidados
        evitam dor de cabeça depois.
      </p>

      <h2 id="o-que-e">O que é integração de sistemas</h2>
      <p>
        Integrar sistemas é fazer com que eles troquem informações automaticamente. Quando um pedido entra na loja
        virtual, ele aparece no ERP sem ninguém digitar. Quando o estoque muda no ERP, a loja é atualizada. Quando a nota é
        emitida, o cliente recebe o aviso. A informação é lançada uma vez e chega aonde precisa.
      </p>

      <OrderIntegrationFlow />

      <h2 id="sinais">Sinais de que sua empresa precisa de integração</h2>
      <ul>
        <li>Pedidos da loja virtual ou do marketplace são digitados no ERP manualmente.</li>
        <li>O estoque da loja não bate com o do sistema, e vendas de itens esgotados acontecem.</li>
        <li>O cadastro de clientes ou produtos é feito duas vezes, em sistemas diferentes.</li>
        <li>Alguém passa horas por semana exportando e importando planilhas.</li>
        <li>Erros de digitação geram notas erradas, entregas trocadas ou cobranças indevidas.</li>
        <li>A empresa deixa de adotar uma ferramenta boa porque &ldquo;ela não conversa com o ERP&rdquo;.</li>
      </ul>

      <BeforeAfterIntegration />

      <h2 id="formas">As formas de integrar o ERP</h2>

      <h3>API</h3>
      <p>
        A API é um canal oficial que um sistema oferece para outros consultarem e enviarem dados. É a forma mais
        organizada de integração: documentada, segura e mantida pelo fornecedor. Lojas virtuais, marketplaces, CRMs e ERPs
        em nuvem quase sempre têm uma.
      </p>

      <h3>Webhooks</h3>
      <p>
        O webhook é um aviso automático: em vez de outro sistema perguntar a cada minuto se há pedidos novos, a loja
        avisa no momento em que o pedido é criado. Isso deixa a integração mais rápida e mais leve para os dois lados.
      </p>

      <h3>Banco de dados</h3>
      <p>
        Muitos ERPs instalados no servidor da empresa não têm API, mas guardam tudo em um banco de dados, como SQL Server,
        Firebird, PostgreSQL ou MySQL. Nesse caso, a integração pode ler e, com cuidado, gravar diretamente no banco. É o
        caminho que permite integrar sistemas que &ldquo;não integram&rdquo;.
      </p>

      <h3>Arquivos</h3>
      <p>
        Alguns sistemas só trocam informações por arquivos, como CSV, XML ou os arquivos de remessa e retorno dos bancos.
        A integração pode gerar, enviar, ler e processar esses arquivos automaticamente.
      </p>

      <h3>Plataformas de automação</h3>
      <p>
        Ferramentas como o n8n ficam no meio do caminho e orquestram os fluxos: recebem o webhook da loja, consultam o
        ERP, aplicam regras e registram cada execução. Elas aceleram o projeto e facilitam o acompanhamento.
      </p>

      <IntegrationMethods />

      <InlinePostCta
        slug={slug}
        service="integracao"
        text="Tem dois sistemas que deveriam conversar e não conversam?"
        label="Conversar sobre integração"
        message={`Olá! Li o artigo sobre integração de sistemas no site da ${brand} e gostaria de integrar sistemas da minha empresa.`}
      />

      <h2 id="sem-api">E quando o ERP não tem API?</h2>
      <p>
        Essa é uma das situações mais comuns entre pequenas e médias empresas, principalmente com ERPs instalados
        localmente e sistemas mais antigos. A boa notícia é que, na maioria dos casos, dá para integrar sem trocar de
        sistema:
      </p>
      <ol>
        <li>
          <strong>Mapear o banco de dados:</strong> identificar em quais tabelas ficam pedidos, clientes, produtos,
          estoque e financeiro.
        </li>
        <li>
          <strong>Criar uma camada de integração:</strong> um pequeno serviço instalado perto do banco, que lê os dados e
          os disponibiliza para os outros sistemas como se fosse uma API.
        </li>
        <li>
          <strong>Definir o que pode ser gravado:</strong> leitura é simples e segura. Gravar no banco de outro sistema
          exige mais cuidado, para respeitar as regras do ERP. Às vezes, o mais seguro é usar uma tela de importação que o
          próprio ERP já oferece.
        </li>
      </ol>
      <p>
        Se o seu sistema usa banco Firebird, muito comum em ERPs brasileiros, temos um artigo específico sobre{" "}
        <Link href={blogPostPath("integracao-firebird")}>integração com Firebird</Link>.
      </p>

      <h2 id="cuidados">Cuidados que evitam problemas depois</h2>
      <ul>
        <li>
          <strong>Definir a fonte da verdade:</strong> para cada informação, um sistema manda. O estoque, por exemplo,
          costuma ser do ERP. Sem essa regra, um sistema sobrescreve o outro.
        </li>
        <li>
          <strong>Registro de cada operação:</strong> a integração precisa registrar o que foi enviado, quando e com qual
          resultado. Sem isso, descobrir por que um pedido não chegou vira uma investigação.
        </li>
        <li>
          <strong>Tratamento de falhas:</strong> sistemas ficam fora do ar. A integração deve tentar de novo, avisar
          quando não conseguir e nunca duplicar um pedido ao reenviar.
        </li>
        <li>
          <strong>Validação dos dados:</strong> CPF, CNPJ, NCM, unidade de medida e endereço precisam ser conferidos antes
          de entrar no ERP. Integração não corrige cadastro errado; ela espalha o erro mais rápido.
        </li>
        <li>
          <strong>Segurança:</strong> credenciais guardadas com cuidado, conexões criptografadas e o banco de dados nunca
          exposto diretamente na internet.
        </li>
      </ul>

      <Callout type="dica" title="Comece pelo fluxo que mais dói">
        <p>
          Não é preciso integrar tudo de uma vez. Escolha o processo que gera mais retrabalho ou mais erros, geralmente
          pedidos ou estoque, integre, acompanhe por algumas semanas e depois passe para o próximo.
        </p>
      </Callout>

      <h2 id="custo">O que define o custo de uma integração</h2>
      <p>Cada projeto é diferente, mas o esforço depende principalmente de:</p>
      <ul>
        <li>quantos sistemas e quantos fluxos serão integrados;</li>
        <li>se os sistemas têm API documentada ou se será preciso trabalhar com banco de dados ou arquivos;</li>
        <li>se a integração é só de leitura ou também grava dados;</li>
        <li>o volume de operações e a necessidade de tempo real;</li>
        <li>as regras de negócio envolvidas, como tabelas de preço, impostos e exceções.</li>
      </ul>
      <p>
        Por isso, um diagnóstico rápido do cenário, com os sistemas envolvidos e o processo atual, é o primeiro passo
        para um orçamento realista.
      </p>

      <Callout type="resumo">
        <ul>
          <li>Integrar é fazer a informação ser lançada uma vez e chegar aonde precisa.</li>
          <li>API, webhooks, banco de dados e arquivos são as formas mais comuns.</li>
          <li>ERP sem API ainda pode ser integrado pelo banco de dados.</li>
          <li>Fonte da verdade, registros e tratamento de falhas evitam problemas.</li>
        </ul>
      </Callout>

      <p>
        A {brand} é especializada em integrar ERPs a lojas virtuais, CRMs, WhatsApp e outros sistemas, inclusive quando
        não existe integração nativa. Saiba mais na página de <Link href={routes.integracao}>integração de sistemas</Link>.
      </p>
    </>
  );
}

export const post: BlogPost = {
  slug,
  title: "Integração de sistemas: como conectar o ERP à loja virtual, ao CRM e a outras ferramentas",
  seoTitle: "Integração de Sistemas: Como Conectar o ERP a Outras Ferramentas",
  description:
    "Formas de integrar o ERP à loja virtual, ao CRM e a outros sistemas: API, webhooks, banco de dados e o que fazer quando o ERP não tem API.",
  category: "Integração de sistemas",
  keywords: [
    "integração de sistemas",
    "integração com erp",
    "integração erp e-commerce",
    "erp sem api",
    "integração de api",
    "integrar sistemas da empresa",
  ],
  publishedAt: "2026-12-26",
  readingMinutes: 7,
  service: "integracao",
  cta: {
    title: "Quer parar de digitar a mesma informação em dois sistemas?",
    text: "Conte quais sistemas a sua empresa usa e onde está o retrabalho. Indicamos a forma de integração mais segura para o seu cenário.",
    label: "Conversar sobre integração",
    whatsappMessage: `Olá! Li o artigo sobre integração de sistemas no site da ${brand} e gostaria de integrar o ERP com outros sistemas da minha empresa.`,
  },
  Content,
};

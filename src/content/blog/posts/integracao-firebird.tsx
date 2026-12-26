import Link from "next/link";
import { blogPostPath, routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { Callout, InlinePostCta } from "@/components/blog/ArticleBlocks";
import { FirebirdArchitecture, FirebirdEventTable } from "@/components/blog/figures/integracao";
import type { BlogPost } from "../types";

const slug = "integracao-firebird";
const brand = siteConfig.name;

function Content() {
  return (
    <>
      <p>
        Muitos ERPs brasileiros, principalmente os que nasceram em Delphi e atendem comércio, indústria e distribuição,
        guardam seus dados em um banco <strong>Firebird</strong>. São sistemas estáveis, que a empresa conhece bem e não
        quer trocar. O desafio aparece quando é preciso conectar esse ERP a uma loja virtual, a um marketplace, ao
        WhatsApp ou a um dashboard, e o fornecedor responde que &ldquo;o sistema não tem integração&rdquo;.
      </p>
      <p>
        Na maioria dos casos, a integração é possível, sim, e sem trocar de sistema. Este artigo explica como, quais
        armadilhas são comuns em bancos Firebird e como fazer isso com segurança.
      </p>

      <h2 id="o-que-e">O que é o Firebird e por que ele é tão comum no Brasil</h2>
      <p>
        O Firebird é um banco de dados relacional de código aberto, derivado do InterBase, que surgiu em 2000. Ele é leve,
        não tem custo de licença e funciona bem em servidores modestos, o que o tornou a escolha natural de muitas
        software houses brasileiras por mais de duas décadas. Por isso, é comum encontrá-lo em ERPs de lojas,
        distribuidoras, indústrias e prestadores de serviço, muitas vezes instalado em um servidor dentro da própria
        empresa.
      </p>

      <h2 id="desafios">Por que integrar um ERP com Firebird parece difícil</h2>
      <ul>
        <li>
          <strong>Falta de API:</strong> o ERP foi feito para uso interno e não oferece um canal oficial para outros
          sistemas.
        </li>
        <li>
          <strong>Servidor na rede local:</strong> o banco fica em um computador da empresa, sem acesso pela internet, o
          que é correto do ponto de vista de segurança, mas exige uma estratégia para levar os dados para fora.
        </li>
        <li>
          <strong>Versões diferentes:</strong> ainda há muitos bancos em Firebird 2.5 convivendo com 3.0, 4.0 e 5.0. A
          versão 3.0 mudou a autenticação e passou a criptografar a conexão, e drivers antigos podem não conseguir se
          conectar sem ajustes na configuração.
        </li>
        <li>
          <strong>Codificação de caracteres:</strong> bancos antigos costumam usar WIN1252 ou nenhum charset definido.
          Sem tratamento, acentos e cedilhas chegam quebrados na loja virtual ou no WhatsApp.
        </li>
        <li>
          <strong>Estrutura sem documentação:</strong> nomes de tabelas e campos abreviados, regras de negócio dentro de
          triggers e procedures, e pouca ou nenhuma documentação do fornecedor.
        </li>
      </ul>

      <h2 id="como-integrar">Como integrar um sistema que usa Firebird</h2>

      <h3>1. Mapear o banco de dados</h3>
      <p>
        O primeiro passo é entender onde estão as informações: pedidos, itens, clientes, produtos, preços, estoque, notas
        e títulos financeiros. Também é preciso identificar regras escondidas, como triggers que atualizam o estoque ou
        geradores que criam os códigos dos registros.
      </p>

      <h3>2. Instalar um agente de integração perto do banco</h3>
      <p>
        Em vez de abrir a porta do Firebird para a internet, um pequeno serviço é instalado no próprio servidor ou na rede
        da empresa. Ele lê o banco localmente e envia os dados para fora por uma conexão segura (HTTPS), sempre de dentro
        para fora. Assim, não é preciso liberar portas no firewall nem expor o banco.
      </p>

      <FirebirdArchitecture />

      <h3>3. Detectar o que mudou</h3>
      <p>Para não reler o banco inteiro a cada ciclo, a integração precisa saber o que é novo ou foi alterado. Os caminhos mais comuns são:</p>
      <ul>
        <li>usar campos de data de alteração, quando o ERP os mantém;</li>
        <li>comparar códigos sequenciais, para registros que só são incluídos, como pedidos e notas;</li>
        <li>
          criar uma tabela de eventos alimentada por triggers, quando combinado com o fornecedor do ERP, para registrar
          cada inclusão e alteração.
        </li>
      </ul>

      <FirebirdEventTable />

      <h3>4. Expor os dados como uma API</h3>
      <p>
        Com os dados organizados, a camada de integração passa a funcionar como a API que o ERP não tem: a loja consulta
        estoque e preço, o dashboard recebe vendas e financeiro, e a automação de WhatsApp sabe quais títulos estão
        vencendo.
      </p>

      <h3>5. Gravar no ERP só com regras claras</h3>
      <p>
        Ler é simples e seguro. Gravar, como incluir pedidos da loja virtual no ERP, exige respeitar as regras do sistema:
        geradores de código, cálculo de impostos, baixa de estoque. Sempre que possível, a gravação segue o mesmo caminho
        que o ERP usa, ou passa por uma tabela intermediária que o próprio sistema importa.
      </p>

      <InlinePostCta
        slug={slug}
        service="firebird"
        text="O fornecedor disse que o seu ERP com Firebird não integra?"
        label="Avaliar a integração"
        message={`Olá! Li o artigo sobre integração com Firebird no site da ${brand} e gostaria de integrar o meu sistema.`}
      />

      <h2 id="cuidados">Cuidados técnicos que fazem diferença</h2>
      <ul>
        <li>
          <strong>Usuário somente leitura:</strong> para consultas, use um usuário do banco sem permissão de alteração.
          Isso protege os dados contra qualquer erro na integração.
        </li>
        <li>
          <strong>Transações curtas:</strong> no Firebird, uma transação que fica aberta por muito tempo impede a limpeza
          das versões antigas dos registros. O banco cresce e fica lento. A integração deve abrir transações curtas,
          preferencialmente somente leitura, e encerrá-las logo.
        </li>
        <li>
          <strong>Consultas leves e horários adequados:</strong> cargas grandes, como o histórico inicial, devem ser feitas
          fora do horário de pico; as atualizações do dia a dia leem só o que mudou.
        </li>
        <li>
          <strong>Charset tratado na leitura:</strong> converter corretamente a codificação evita nomes de produtos e
          clientes com caracteres estranhos.
        </li>
        <li>
          <strong>Porta 3050 fechada para a internet:</strong> o banco nunca deve ficar acessível de fora. O agente local
          e as conexões de saída resolvem a comunicação sem esse risco.
        </li>
        <li>
          <strong>Monitoramento:</strong> se o servidor desligar ou o ERP for atualizado, a integração precisa avisar, e
          não falhar em silêncio.
        </li>
      </ul>

      <Callout type="atencao" title="Combine as mudanças com o fornecedor do ERP">
        <p>
          Criar tabelas, triggers ou procedures no banco de um ERP de terceiros pode conflitar com atualizações do
          sistema. Sempre que a integração precisar alterar a estrutura do banco, o ideal é alinhar com o fornecedor e
          manter essas alterações separadas e documentadas.
        </p>
      </Callout>

      <h2 id="exemplos">O que dá para fazer depois da integração</h2>
      <ul>
        <li>
          <strong>Loja virtual e marketplaces:</strong> estoque e preço atualizados automaticamente e pedidos entrando no
          ERP sem digitação.
        </li>
        <li>
          <strong>Dashboards:</strong> vendas, margens, estoque e financeiro em um painel atualizado, como explicamos no
          artigo sobre <Link href={blogPostPath("dashboard-erp")}>dashboard com dados do ERP</Link>.
        </li>
        <li>
          <strong>WhatsApp:</strong> lembretes de vencimento, avisos de faturamento e status de pedido enviados a partir
          dos dados do ERP. Veja como no artigo sobre{" "}
          <Link href={blogPostPath("automacao-de-whatsapp-para-empresas")}>automação de WhatsApp para empresas</Link>.
        </li>
        <li>
          <strong>Aplicativos e portais:</strong> catálogo para representantes, portal do cliente com segunda via e
          histórico de pedidos, programas de cashback.
        </li>
      </ul>

      <h2 id="software-houses">Para empresas que desenvolvem ERP com Firebird</h2>
      <p>
        Se você é fornecedor de um ERP com Firebird, os seus clientes provavelmente já pedem integração com lojas
        virtuais, WhatsApp e dashboards. Uma camada de integração feita em parceria permite oferecer essas funcionalidades
        sem desviar o seu time do produto principal. Conheça a nossa proposta de{" "}
        <Link href={routes.parceria}>parceria para fornecedores de ERP</Link>.
      </p>

      <Callout type="resumo">
        <ul>
          <li>ERP com Firebird sem API pode ser integrado pelo banco de dados, sem trocar de sistema.</li>
          <li>Um agente local envia os dados para fora sem expor o banco na internet.</li>
          <li>Transações curtas, usuário somente leitura e charset tratado evitam os problemas mais comuns.</li>
          <li>Depois de integrado, o ERP alimenta loja virtual, dashboards, WhatsApp e portais.</li>
        </ul>
      </Callout>

      <p>
        A {brand} tem experiência em integrar ERPs com banco Firebird a lojas virtuais, CRMs, WhatsApp e dashboards.
        Saiba mais na página de <Link href={routes.firebird}>integração com Firebird</Link>.
      </p>
    </>
  );
}

export const post: BlogPost = {
  slug,
  title: "Integração com Firebird: como conectar um ERP legado a APIs, loja virtual e dashboards",
  seoTitle: "Integração com Firebird: Conecte seu ERP a APIs e Dashboards",
  description:
    "Como integrar um ERP com banco Firebird sem API a lojas virtuais, WhatsApp e dashboards, com segurança e sem deixar o sistema lento.",
  category: "Integração de sistemas",
  keywords: [
    "integração firebird",
    "firebird api",
    "erp firebird integração",
    "integrar sistema legado",
    "firebird loja virtual",
    "firebird dashboard",
  ],
  publishedAt: "2026-12-26",
  readingMinutes: 8,
  service: "firebird",
  cta: {
    title: "Seu ERP usa Firebird e precisa conversar com outros sistemas?",
    text: "Diga qual sistema você usa, a versão do Firebird (se souber) e o que precisa integrar. Avaliamos a viabilidade sem compromisso.",
    label: "Avaliar minha integração",
    whatsappMessage: `Olá! Li o artigo sobre integração com Firebird no site da ${brand} e gostaria de integrar um sistema que usa banco Firebird.`,
  },
  Content,
};

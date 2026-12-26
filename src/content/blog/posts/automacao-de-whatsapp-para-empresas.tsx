import Link from "next/link";
import { blogPostPath, routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { Callout, InlinePostCta } from "@/components/blog/ArticleBlocks";
import { CollectionCadence, ErpToWhatsAppFlow, OrderStatusMessages, WhatsAppCollectionChat } from "@/components/blog/figures/whatsapp";
import type { BlogPost } from "../types";

const slug = "automacao-de-whatsapp-para-empresas";
const brand = siteConfig.name;

function Content() {
  return (
    <>
      <p>
        O WhatsApp virou o principal canal de conversa entre empresas e clientes no Brasil. O problema é que boa parte
        dessas mensagens ainda é enviada à mão: alguém confere os boletos vencidos e manda um lembrete para cada cliente,
        avisa que o pedido saiu para entrega ou confirma um agendamento. Quando essa pessoa está ocupada ou de férias, as
        mensagens simplesmente não saem.
      </p>
      <p>
        A <strong>automação de WhatsApp</strong> resolve isso enviando as mensagens certas, no momento certo, a partir do
        que acontece nos seus sistemas. Neste artigo, você vai ver o que dá para automatizar, a diferença entre a API
        oficial e as ferramentas não oficiais, e como integrar o WhatsApp ao ERP.
      </p>

      <h2 id="o-que-e">O que é automação de WhatsApp</h2>
      <p>
        É o envio e o recebimento de mensagens sem que alguém precise digitar cada uma. Existem dois grandes tipos, que
        muitas vezes se confundem:
      </p>
      <ul>
        <li>
          <strong>Chatbot de atendimento:</strong> responde quando o cliente manda mensagem, com menus, respostas prontas
          ou inteligência artificial, e encaminha para um atendente quando necessário.
        </li>
        <li>
          <strong>Mensagens disparadas por eventos:</strong> o sistema da empresa envia a mensagem quando algo acontece,
          como um boleto que vence amanhã, uma nota que foi faturada ou um pedido que mudou de status.
        </li>
      </ul>
      <p>
        O segundo tipo costuma trazer o retorno mais rápido, porque substitui tarefas repetitivas que hoje ocupam a
        equipe do financeiro, da expedição e do atendimento. E ele depende de uma coisa: integração com o sistema onde os
        dados estão, geralmente o ERP.
      </p>

      <h2 id="exemplos">O que dá para automatizar</h2>
      <h3>Financeiro</h3>
      <ul>
        <li>Lembrete alguns dias antes do vencimento, com o boleto ou a chave Pix</li>
        <li>Aviso no dia do vencimento e após o atraso, com uma régua de cobrança definida</li>
        <li>Confirmação de pagamento recebido</li>
        <li>Envio da segunda via sob demanda: o cliente pede e recebe na hora</li>
      </ul>

      <WhatsAppCollectionChat />
      <h3>Vendas e pedidos</h3>
      <ul>
        <li>Confirmação do pedido com resumo dos itens</li>
        <li>Aviso de faturamento com a nota fiscal</li>
        <li>Atualização a cada mudança de status: separado, enviado, saiu para entrega, entregue</li>
        <li>Mensagem de recompra para clientes que não compram há algum tempo</li>
      </ul>

      <OrderStatusMessages />
      <h3>Serviços e agendamentos</h3>
      <ul>
        <li>Confirmação e lembrete de horário, com opção de remarcar</li>
        <li>Aviso de que o serviço foi concluído ou o equipamento está pronto</li>
        <li>Pesquisa de satisfação depois do atendimento</li>
      </ul>
      <h3>Uso interno</h3>
      <ul>
        <li>Resumo diário de vendas para o gestor</li>
        <li>Alerta de estoque abaixo do mínimo para o comprador</li>
        <li>Aviso de pedido parado há muito tempo para o responsável</li>
      </ul>

      <InlinePostCta
        slug={slug}
        service="automacao"
        text="Sua equipe ainda manda cobranças e avisos um por um?"
        label="Automatizar meu WhatsApp"
        message={`Olá! Li o artigo sobre automação de WhatsApp no site da ${brand} e gostaria de automatizar mensagens da minha empresa.`}
      />

      <h2 id="api-oficial">API oficial ou ferramenta não oficial?</h2>
      <p>
        Essa é a decisão mais importante do projeto. Existem ferramentas que automatizam o WhatsApp simulando um
        navegador conectado ao WhatsApp Web. Elas são baratas e rápidas de configurar, mas não são autorizadas pela Meta,
        dona do WhatsApp.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>API oficial (WhatsApp Business Platform)</th>
            <th>Ferramentas não oficiais</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Risco de bloqueio</strong>
            </td>
            <td>Baixo, desde que as regras de uso sejam seguidas</td>
            <td>Alto: o número pode ser banido sem aviso</td>
          </tr>
          <tr>
            <td>
              <strong>Estabilidade</strong>
            </td>
            <td>Feita para integração entre sistemas</td>
            <td>Pode parar a cada atualização do WhatsApp</td>
          </tr>
          <tr>
            <td>
              <strong>Custo</strong>
            </td>
            <td>Cobrança da Meta por mensagem, conforme a categoria</td>
            <td>Mensalidade baixa da ferramenta</td>
          </tr>
          <tr>
            <td>
              <strong>Indicado para</strong>
            </td>
            <td>Cobranças, avisos e comunicação com clientes</td>
            <td>Testes, sem depender do número principal</td>
          </tr>
        </tbody>
      </table>
      <p>
        Para uma empresa, perder o número que os clientes conhecem é um prejuízo muito maior do que a economia com a
        ferramenta. Por isso, para mensagens que envolvem dinheiro e relacionamento com o cliente, a recomendação é a API
        oficial.
      </p>

      <h3>Como funciona a API oficial</h3>
      <ul>
        <li>
          <strong>Modelos aprovados:</strong> mensagens enviadas por iniciativa da empresa usam modelos (templates)
          cadastrados e aprovados pela Meta, com campos variáveis como nome, valor e vencimento.
        </li>
        <li>
          <strong>Janela de atendimento:</strong> quando o cliente envia uma mensagem, abre-se uma janela de 24 horas em
          que a empresa pode responder livremente.
        </li>
        <li>
          <strong>Categorias de mensagem:</strong> a Meta separa as mensagens em categorias como utilidade (cobranças,
          avisos de pedido), marketing (promoções) e autenticação (códigos de acesso). Cada categoria tem um preço, e
          mensagens de marketing costumam ser bem mais caras que as de utilidade.
        </li>
        <li>
          <strong>Consentimento:</strong> o cliente precisa ter autorizado o contato pelo WhatsApp, o que também é exigido
          pela LGPD.
        </li>
      </ul>

      <Callout type="atencao" title="Confira os preços na tabela oficial da Meta">
        <p>
          Os valores por mensagem variam por país e por categoria, e a Meta revisa a tabela periodicamente. Antes de
          estimar o custo mensal, consulte a tabela vigente e some a mensalidade do provedor, se você usar um. Na maioria
          dos casos de cobrança e aviso de pedido, o custo das mensagens é pequeno perto do tempo que a equipe deixa de
          gastar.
        </p>
      </Callout>

      <h2 id="integracao-erp">Por que integrar o WhatsApp ao ERP</h2>
      <p>
        Uma ferramenta de disparo sozinha não sabe quem está devendo ou qual pedido foi faturado. Sem integração, alguém
        precisa exportar uma lista do sistema e importar na ferramenta, e o trabalho manual continua. Com a integração:
      </p>
      <ol>
        <li>O ERP registra um evento: título vencendo, nota emitida, pedido com novo status.</li>
        <li>Uma automação lê esse evento, por API, webhook ou consulta ao banco de dados.</li>
        <li>A automação monta a mensagem com os dados do cliente e envia pela API oficial.</li>
        <li>O envio fica registrado, e respostas do cliente podem voltar para o atendimento ou para o próprio sistema.</li>
      </ol>

      <ErpToWhatsAppFlow />
      <p>
        Ferramentas como o n8n ajudam a montar esses fluxos com regras de negócio, horários de envio e registro de cada
        execução. Quando o ERP não tem API, a conexão pode ser feita pelo banco de dados, como explicamos no artigo sobre{" "}
        <Link href={blogPostPath("integracao-de-sistemas-erp")}>integração de sistemas com o ERP</Link>.
      </p>

      <h2 id="boas-praticas">Boas práticas para não incomodar o cliente</h2>
      <ul>
        <li>
          <strong>Mensagens úteis primeiro:</strong> cobranças, confirmações e avisos de pedido são bem recebidos.
          Promoções em excesso geram bloqueios e denúncias, que prejudicam a qualidade do número.
        </li>
        <li>
          <strong>Horário comercial:</strong> programe os envios para horários razoáveis.
        </li>
        <li>
          <strong>Tom humano e claro:</strong> identifique a empresa, seja direto e diga o que o cliente precisa fazer.
        </li>
        <li>
          <strong>Saída fácil:</strong> ofereça uma forma simples de parar de receber mensagens que não sejam
          essenciais.
        </li>
        <li>
          <strong>Caminho para um atendente:</strong> se o cliente responder, alguém precisa ver a mensagem.
        </li>
      </ul>

      <h2 id="por-onde-comecar">Por onde começar</h2>
      <ol>
        <li>Escolha um processo que hoje é feito à mão e se repete muito, como lembretes de vencimento.</li>
        <li>Defina as regras: quando enviar, para quem, com qual texto e o que fazer se o cliente responder.</li>
        <li>Verifique de onde vêm os dados (ERP, sistema financeiro, planilha) e como acessá-los.</li>
        <li>Configure o número na API oficial e cadastre os modelos de mensagem.</li>
        <li>Teste com um grupo pequeno de clientes, acompanhe os resultados e depois amplie.</li>
      </ol>

      <CollectionCadence />

      <Callout type="resumo">
        <ul>
          <li>Mensagens disparadas por eventos do sistema costumam dar o retorno mais rápido.</li>
          <li>Use a API oficial para não arriscar o número que os clientes conhecem.</li>
          <li>A integração com o ERP é o que elimina o trabalho manual de verdade.</li>
          <li>Comece por um processo, meça e depois amplie.</li>
        </ul>
      </Callout>

      <p>
        A {brand} desenvolve automações de WhatsApp integradas ao ERP, com cobranças, avisos e relatórios automáticos.
        Veja exemplos na página de <Link href={routes.automacao}>automação de processos</Link>.
      </p>
    </>
  );
}

export const post: BlogPost = {
  slug,
  title: "Automação de WhatsApp para empresas: cobranças, avisos e integração com o ERP",
  seoTitle: "Automação de WhatsApp para Empresas: Cobranças e Avisos",
  description:
    "O que dá para automatizar no WhatsApp da empresa, API oficial ou ferramenta não oficial, custos e como integrar as mensagens ao seu ERP.",
  category: "Automação",
  keywords: [
    "automação de whatsapp",
    "automação de whatsapp para empresas",
    "cobrança automática whatsapp",
    "api oficial do whatsapp",
    "whatsapp integrado ao erp",
    "n8n whatsapp",
  ],
  publishedAt: "2026-12-26",
  readingMinutes: 8,
  service: "automacao",
  cta: {
    title: "Quer que as cobranças e os avisos saiam sozinhos do seu sistema?",
    text: "Conte qual mensagem a sua equipe envia à mão hoje e qual sistema vocês usam. Mostramos como automatizar com a API oficial.",
    label: "Conversar sobre automação",
    whatsappMessage: `Olá! Li o artigo sobre automação de WhatsApp no site da ${brand} e gostaria de automatizar as mensagens da minha empresa.`,
  },
  Content,
};

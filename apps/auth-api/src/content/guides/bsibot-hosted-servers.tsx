import { Link } from "@tanstack/solid-router";
import { ArticleImage } from "../../components/content/ArticleMedia";
import pricing from "./media/bsibot-hosted-servers/pricing.png";

export function FronBotHostedServers() {
  return (
    <>
      <p>
        Executar o FronBot para uma equipe no seu próprio computador ou em uma VPS dá controle, mas você também fica
        responsável por manter essa máquina. Um servidor hospedado do FronBot dá à sua equipe uma máquina Linux para
        trabalhar, sem exigir que você configure uma VPS por conta própria. Este guia aborda os planos disponíveis, como
        começar e quando a hospedagem própria pode fazer mais sentido.
      </p>

      <h2>O que é um servidor hospedado do FronBot?</h2>
      <p>
        Um servidor hospedado do FronBot é uma máquina Linux em que o FronBot da sua equipe roda. O FronBot a configura
        para você, então não é preciso preparar o seu próprio computador ou VPS. Os espaços de trabalho, as conversas e
        os arquivos dos seus agentes ficam no servidor, e você pode se conectar à sua equipe a partir de outro
        dispositivo.
      </p>
      <p>
        Um novo servidor hospedado pode começar em um servidor virtual que o FronBot aluga da Leaseweb. O aviso de
        privacidade cita dois locais: Amsterdã e perto de Washington, D.C., para uma compra em dólares americanos ou em
        reais, com Amsterdã como alternativa. Quando não há servidor Leaseweb livre, o servidor começa em uma sandbox
        boat, como antes.
      </p>
      <p>
        O servidor oferece um lugar para o FronBot rodar; ele não inclui acesso a modelos de IA. Você conecta um
        provedor separadamente, e seus agentes usam os modelos disponíveis por meio desse provedor.
      </p>
      <p>
        Prefere um Mac como servidor? Essa também é uma opção. Podemos executar o FronBot em um Mac mini dedicado. Entre
        em contato, e definimos os detalhes juntos.
      </p>

      <h2>Planos de servidor hospedado do FronBot</h2>
      <p>
        Os planos diferem principalmente em quantos membros da equipe podem participar, quanto armazenamento está
        disponível e quão rápido o servidor roda, e não no número de agentes que você pode criar.
      </p>
      <p>
        O Starter é para uma pessoa, com 25 GB de armazenamento e velocidade básica. Pode servir para um fundador ou
        freelancer que quer que os agentes continuem trabalhando em pesquisa, tarefas administrativas de rotina ou
        trabalho para clientes enquanto o notebook está fechado.
      </p>
      <p>
        O Standard comporta até 5 membros, com 75 GB de armazenamento e o dobro da velocidade do Starter. Pense em uma
        pequena consultoria de software que atende vários projetos de clientes: a equipe poderia usar agentes para
        revisão de código, pesquisa e preparação de anotações de projeto.
      </p>
      <p>
        O Pro comporta até 10 membros, com 150 GB de armazenamento e quatro vezes a velocidade básica. É voltado para
        equipes maiores ou cargas de trabalho mais pesadas, especialmente as que envolvem mais trabalho no navegador.
      </p>
      <p>Você pode pagar mensalmente ou anualmente. A opção anual economiza 20%.</p>
      <ArticleImage
        src={pricing}
        alt="Planos Starter, Standard e Pro com preços mensais em dólares americanos, cobrados anualmente."
        width={1078}
        height={574}
        caption="Os preços são em dólares americanos e cobrados anualmente. O Starter tem 25 GB de armazenamento, o Standard tem 75 GB e o Pro tem 150 GB."
      />
      <p>
        Trabalhar em uma empresa também exige uma licença comercial. Uma licença Starter para um usuário custa €10 por
        mês, e uma licença Team custa €25 por mês para dois usuários e €15 por usuário adicional, até 25 usuários. Com
        um servidor hospedado, a licença custa 10% menos, e você pode comprar os dois com um único pagamento. A cobrança
        anual também dá 20% de desconto na licença.
      </p>

      <h2>Primeiros passos com um servidor hospedado</h2>
      <p>
        Depois que você escolhe um plano e conclui o pagamento, o FronBot provisiona um servidor Linux e o conecta ao
        seu aplicativo. Em seguida, leva você direto à configuração do provedor, para que não precise procurá-la nas
        Configurações do servidor.
      </p>
      <p>
        Conecte um provedor de IA antes de criar seu primeiro agente. O plano do servidor cobre a máquina em que o
        FronBot roda; o acesso a modelos vem do provedor que você conecta. Depois disso, você pode configurar agentes
        para a sua equipe e convidar colegas para participar.
      </p>

      <h2>O que acontece quando você não está usando o servidor?</h2>
      <p>
        Um servidor Leaseweb roda o tempo todo: ele não para depois do último uso. Quando nenhuma máquina Leaseweb está
        livre, o servidor começa em uma sandbox boat, como antes. Essa sandbox não precisa ficar ativa quando ninguém a
        está usando. Após um período de inatividade, ela para, mas mantém os dados. Ela inicia de novo quando alguém se
        conecta e pode despertar pouco antes de uma rotina agendada, para que a rotina seja executada no horário certo.
      </p>
      <p>
        Mensagens e webhooks também despertam a sandbox. Quando alguém menciona o FronBot ou lhe envia uma mensagem no
        Slack, Discord ou Telegram, a sandbox inicia e responde assim que voltar a ficar online. Uma rotina de webhook
        funciona da mesma forma: a primeira entrega recebe uma resposta de “tente novamente mais tarde” e inicia a
        sandbox, o que leva alguns minutos. Uma tentativa posterior a alcança. A maioria dos remetentes de webhook, como
        Shopify e Stripe, tenta de novo por conta própria durante horas.
      </p>

      <h2>Servidor hospedado ou hospedagem própria?</h2>
      <p>
        Muitas equipes se perguntam se devem usar um servidor hospedado do FronBot ou executar um por conta própria. A
        principal diferença é quem fornece e cuida da máquina. Veja o que considerar ao escolher entre os dois.
      </p>
      <p>
        Com um servidor hospedado, o FronBot fornece a máquina Linux, então sua equipe não precisa configurar nem manter
        o próprio computador servidor. Se você hospeda por conta própria, o FronBot roda em uma máquina que você
        controla. Você tem mais controle sobre o hardware, mas mantê-lo disponível e em funcionamento fica por sua
        conta.
      </p>
      <p>
        Um servidor hospedado serve para equipes que querem usar o FronBot sem cuidar de uma máquina. A hospedagem
        própria faz mais sentido se você já tem hardware adequado e quer gerenciar a configuração. Veja nosso guia sobre{" "}
        <Link to="/news/$slug" params={{ slug: "rode-o-servidor-da-equipe-voce-mesmo" }}>
          como executar o servidor da equipe por conta própria
        </Link>{" "}
        para os detalhes da hospedagem própria.
      </p>

      <h2>Em resumo</h2>
      <p>
        Se você quer um servidor de equipe sem configurar e manter a máquina por conta própria, um servidor hospedado do
        FronBot cuida dessa parte. Se preferir usar um hardware que você controla e gerenciar a configuração, a
        hospedagem própria é outra opção.
      </p>
    </>
  );
}

import { BSIBOT_LINKS, EXTERNAL_LINK_REL } from "../../lib/landing-links";

export function YourWorkStaysOnYourComputer() {
  return (
    <>
      <p>
        O FronBot mantém seus workspaces, conversas, anexos, dados de navegação e dados da equipe no computador que o
        executa. Eles ficam em um banco de dados SQLite no seu próprio diretório pessoal. Não existe cópia do nosso
        lado, porque não existe lugar do nosso lado para guardar uma.
      </p>

      <h2>O que isso exclui</h2>
      <p>
        Não conseguimos ler seus chats. Não podemos entregá-los a quem pedir, porque não os temos. Se você apagar o
        banco de dados, a conversa some de vez, em vez de apenas ficar oculta.
      </p>
      <p>
        Isso também muda quem é responsável pelos backups. Nada é enviado, então nada é restaurado para você. Essa troca
        é o objetivo, mas vale saber disso antes de contar com ela.
      </p>

      <h2>A única coisa que isso não exclui</h2>
      <p>
        Local primeiro é uma afirmação sobre armazenamento, não sobre a rede. Seus agentes continuam conversando com
        provedores de modelos, e o que você envia a um agente chega ao provedor para o qual você o apontou. As páginas
        que você abre no navegador integrado continuam sendo carregadas da internet. Os plugins ainda podem fazer
        solicitações.
      </p>
      <p>
        A versão honesta da promessa é mais estreita que o slogan: o FronBot não adiciona nenhum salto próprio.
        Escrevemos exatamente quais dados saem da sua máquina e por quê nas{" "}
        <a href={BSIBOT_LINKS.privacy} target="_blank" rel={EXTERNAL_LINK_REL}>
          notas de privacidade
        </a>
        .
      </p>

      <h2>Para que serve uma conta</h2>
      <p>
        Você pode entrar com uma conta, e algumas coisas realmente precisam de uma: seu perfil e avatar, a configuração
        do host, as associações a equipes, os convites e as sessões lógicas que permitem que os dispositivos se
        encontrem. Essa lista é propositalmente curta, e é só isso. Chats, arquivos e comandos não estão nela.
      </p>
      <p>
        Seu banco de dados continua sendo a fonte da verdade. A conta não é um cache do seu trabalho que por acaso mora
        em outro lugar; é o pequeno volume de estado compartilhado de que duas máquinas precisam para concordar que
        pertencem à mesma pessoa.
      </p>
    </>
  );
}

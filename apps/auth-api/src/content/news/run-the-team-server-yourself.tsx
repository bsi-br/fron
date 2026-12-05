import { Link } from "@tanstack/solid-router";

export function RunTheTeamServerYourself() {
  return (
    <>
      <p>O FronBot mantém seus agentes, conversas, workspaces e arquivos no seu próprio computador.</p>

      <h2>O que uma equipe acrescenta</h2>
      <p>
        Uma equipe é o que você quer quando uma segunda pessoa precisa ver o trabalho. Um computador executa o host, os
        outros entram nele, e os chats e arquivos ficam na máquina que executa o host. Se você mesmo executa esse host,
        o hardware e a rede são seus.
      </p>

      <h2>Para que serve a conta</h2>
      <p>
        Existe um serviço de contas, e ele é propositalmente pequeno. Ele guarda contas, avatares, associações, convites
        e a configuração que permite a um computador encontrar outro. Ele não guarda suas conversas, seus arquivos nem
        seus comandos.
      </p>
      <p>
        O serviço de contas é separado do servidor da equipe. Na hospedagem própria, o host e o seu trabalho rodam em um
        hardware que você controla. Com um servidor hospedado do FronBot, o FronBot fornece a máquina Linux e o trabalho
        da sua equipe fica lá, em vez de no seu próprio computador. O serviço de contas continua cuidando das
        associações e dos convites. Veja nosso{" "}
        <Link to="/guides/$slug" params={{ slug: "servidores-hospedados-bsibot" }}>
          guia dos servidores hospedados do FronBot
        </Link>{" "}
        para os planos e a configuração.
      </p>
      <p>
        Em outras palavras, o serviço de contas cuida da conexão entre pessoas e servidores; o servidor da equipe é onde
        o trabalho compartilhado fica.
      </p>

      <h2>A troca que você está fazendo</h2>
      <p>
        Hospedar por conta própria significa que a disponibilidade é sua. Se a máquina que executa o host estiver em
        repouso, a equipe fica offline, e ninguém vai acordá-la por você. Esse é o custo, e vale saber disso antes de
        montar um fluxo de trabalho que dependa dele.
      </p>
    </>
  );
}

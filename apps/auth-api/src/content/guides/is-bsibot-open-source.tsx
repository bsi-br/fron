import { Link } from "@tanstack/solid-router";
import { BSIBOT_LINKS, EXTERNAL_LINK_REL } from "../../lib/landing-links";

export function IsFronBotOpenSource() {
  return (
    <>
      <p>
        Sim, o código-fonte do FronBot é público. O código completo do app para desktop, do servidor e do app para
        celular está no{" "}
        <a href={BSIBOT_LINKS.repository} target="_blank" rel={EXTERNAL_LINK_REL}>
          GitHub
        </a>
        . Você pode ler, compilar, alterar e executar o código de graça para uso não comercial.
      </p>

      <p>
        A licença é a <a href={BSIBOT_LINKS.license}>PolyForm Noncommercial License 1.0.0</a>. Ela não é uma licença de
        código aberto aprovada pela OSI, porque não permite o uso comercial. Muita gente chama esse modelo de
        "source-available" (código disponível). Este guia explica o que a licença permite.
      </p>

      <h2>A licença do FronBot em resumo</h2>

      <table>
        <thead>
          <tr>
            <th>Pergunta</th>
            <th>Resposta</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>O código-fonte é público?</td>
            <td>Sim. O código dos apps e do servidor está no GitHub.</td>
          </tr>
          <tr>
            <td>Qual é a licença?</td>
            <td>PolyForm Noncommercial 1.0.0.</td>
          </tr>
          <tr>
            <td>Posso usar de graça?</td>
            <td>Sim, para qualquer finalidade não comercial.</td>
          </tr>
          <tr>
            <td>Posso alterar o código?</td>
            <td>Sim, para uma finalidade não comercial.</td>
          </tr>
          <tr>
            <td>Posso compartilhar a minha cópia?</td>
            <td>Sim, com os termos da licença e os avisos exigidos por ela.</td>
          </tr>
          <tr>
            <td>Minha empresa pode usar no trabalho?</td>
            <td>Não. Esta versão é não comercial.</td>
          </tr>
        </tbody>
      </table>

      <h2>O que você pode fazer de graça</h2>

      <p>
        A PolyForm Noncommercial License permite usar o FronBot para qualquer finalidade não comercial. Alguns exemplos:
      </p>

      <ul>
        <li>Projetos pessoais, trabalhos de hobby e uso particular em casa.</li>
        <li>Estudo, pesquisa, experimentos e testes.</li>
        <li>
          Trabalho em uma instituição de caridade, em uma escola ou universidade, em um grupo de pesquisa público ou em
          um órgão do governo.
        </li>
      </ul>

      <p>
        Para essas finalidades, você também pode alterar o código e dar cópias a outras pessoas. Cada pessoa que receber
        uma cópia sua também deve receber os termos da licença, ou o link para eles, e as linhas que começam com
        "Required Notice:" no arquivo da licença.
      </p>

      <h2>O que conta como uso comercial</h2>

      <p>
        Uso comercial é o uso por uma empresa ou outra pessoa jurídica, ou por uma pessoa no curso de um negócio. Isso
        inclui funcionários que usam o FronBot no trabalho, operações internas da empresa, trabalho para clientes e a
        hospedagem do FronBot para outras pessoas.
      </p>

      <p>Esta versão do FronBot é não comercial, e a licença não permite esse uso.</p>

      <h2>Por que o código é público</h2>

      <p>
        O FronBot roda agentes de IA que podem abrir arquivos, usar um navegador e executar comandos no seu computador
        ou servidor. Com o código-fonte, você pode conferir o que o app faz com os seus dados e o que ele envia para a
        rede. Seus espaços de trabalho, conversas e arquivos ficam no computador que roda o FronBot. O provedor de IA
        que você conecta recebe os prompts de que precisa para fazer o trabalho.
      </p>

      <h2>Onde encontrar o FronBot no GitHub</h2>

      <p>
        O repositório é{" "}
        <a href={BSIBOT_LINKS.repository} target="_blank" rel={EXTERNAL_LINK_REL}>
          github.com/bsi-br/fron
        </a>
        . Para rodar o FronBot em um servidor, leia{" "}
        <Link to="/guides/$slug" params={{ slug: "como-instalar-o-bsibot-em-vps" }}>
          Como instalar o FronBot em uma VPS
        </Link>
        .
      </p>

      <h2>Posso contribuir?</h2>

      <p>
        O FronBot não aceita contribuições de fora da organização BSI. Para relatar um problema ou pedir uma mudança,
        abra uma issue no GitHub.
      </p>

      <h2>Perguntas frequentes</h2>

      <h3>O FronBot é um bot de código aberto?</h3>
      <p>
        O código dele está aberto para leitura e alteração, e é grátis para uso não comercial. Ele não é de código
        aberto no sentido estrito da OSI, porque a licença não permite o uso comercial.
      </p>

      <h3>O que é a PolyForm Noncommercial?</h3>
      <p>
        É uma licença de software padrão do PolyForm Project. Ela dá a você o direito de usar, alterar e compartilhar o
        software para qualquer finalidade que não seja comercial. Também concede uma licença de patente para o mesmo
        uso.
      </p>

      <h3>Posso hospedar o FronBot por conta própria?</h3>
      <p>
        Sim. Você pode rodá-lo no seu próprio computador ou no seu próprio servidor. Hospedá-lo para uma empresa, ou
        como um serviço para outras pessoas, é uso comercial.
      </p>

      <h3>Posso fazer um fork do FronBot e vendê-lo?</h3>
      <p>
        Não. Vender um fork, ou oferecê-lo como serviço pago, é uso comercial, e a licença gratuita não permite isso.
      </p>
    </>
  );
}

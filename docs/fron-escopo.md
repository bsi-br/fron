# FronBot: escopo do projeto

Rascunho para revisão. Data: 02/12/2026. Itens marcados com **(a confirmar)** são sugestões ou dependem de decisão.

## 1. Visão

O FronBot é uma aplicação de assistentes de IA da BSI para pesquisa, experimentação, educação e testes sem finalidade comercial. O primeiro assistente se chama Fron. A aplicação funciona na web e pode ser integrada ao SistemaBSI em ambientes de teste autorizados.

O Fron reutiliza a base técnica do BsiBot e mantém a licença PolyForm Noncommercial 1.0.0. O escopo não inclui venda, assinatura, cobrança ou uso para prestar serviços comerciais.

## 2. Objetivos

1. Validar fluxos de agentes em atividades de pesquisa, educação e teste não comerciais.
2. Avaliar a integração com o SistemaBSI em ambiente de teste e com autorização.
3. Preservar os dados e os limites de acesso de cada organização participante.
4. Manter a licença PolyForm Noncommercial 1.0.0.

## 3. Público

| Público | Necessidade | Como o Fron atende |
|---|---|---|
| Participante autorizado | Avaliar fluxos de IA em atividade não comercial | Ambiente web com dados de teste |
| Equipe técnica | Verificar a integração com o SistemaBSI | API limitada a operações autorizadas |
| Pesquisa ou educação | Testar agentes e fluxos | Dados sintéticos ou autorizados para esse fim |

Setores-alvo iniciais: **(a confirmar)**.

## 4. Escopo da primeira versão

### Dentro

- Site público: início, recursos, SistemaBSI, contato e entrar.
- Cadastro por e-mail com código de 6 dígitos e aceite dos termos.
- Bot na web: chat com histórico e envio de arquivos.
- PWA: a versão web instalável, com ícone e janela própria, em Windows, Mac e Linux.
- Um fluxo com etapas e aprovação humana.
- Módulo de autoclave: leitura do CSV do ciclo, cálculo de F0, comparação com o perfil validado, desvios e relatório.
- API para o SistemaBSI.
- Contas isoladas por organização e limites técnicos de uso.
- Registro de execuções e de aprovações.

### Fora

- Comandar equipamentos ou liberar lotes.
- Aplicativo de computador, que fica para a fase 7, e de celular.
- Automação de navegador.
- Marketplace de plugins.
- Venda, pagamento e cobrança comercial.

## 5. Jornada de um participante autorizado

1. Recebe acesso autorizado ao ambiente de teste.
2. Informa o e-mail, aceita os termos e recebe o código.
3. Usa dados sintéticos ou dados autorizados para uma finalidade não comercial.
4. Avalia o resultado do fluxo e comunica problemas à equipe técnica.

## 6. Regras de comportamento do bot

- Falar português do Brasil.
- Responder sobre a BSI e o SistemaBSI somente com material oficial. Não inventar recursos nem prazos.
- Informar quando não sabe.
- Apresentar o SistemaBSI sem interromper a tarefa.
- Pedir aprovação humana antes de ações importantes.
- Nunca usar dados de uma empresa em respostas a outra.

## 7. Arquitetura

```
Desktop Electron     Cliente web     Cliente móvel
        \                 |              /
         \________ API HTTP autenticada _/
                          |
                 servidor local ou associado
       runtime de agentes, conversas, arquivos e dados locais
                          |
        Módulo geral | Módulo autoclave | Novos módulos
```

| Camada | Tecnologia da base migrada |
|---|---|
| Aplicativo de computador | Electron, SolidJS e TypeScript |
| Agentes e dados locais | Processamento no computador ou no servidor associado; chats e arquivos não ficam no Cloudflare |
| Conta e sessão | Cloudflare Worker e D1 para contas, avatares, associações e sessões lógicas |
| Cliente web | Cliente SolidJS ligado a um servidor BsiBot/Fron autorizado |
| Cliente móvel | Aplicativo Expo/React Native |
| Hospedagem de páginas | Cloudflare Pages/Workers, conforme a aplicação publicada |
| Endereço | `fron.bsiautomacao.com.br` |

O núcleo não conhece autoclaves. Tudo que é específico fica em módulos que podem ser ligados ou desligados. Os cálculos são feitos em código comum e testado. O modelo explica e redige.

### Dados e hospedagem

- Decisão para o FronBot: cada agente terá seu próprio banco SQLite, armazenado no PC do usuário, não no Cloudflare. O escopo dos dados, os caminhos, o esquema, os backups e as migrações ainda precisam ser definidos.
- Até a migração ser implementada e verificada, preservar o banco SQLite compartilhado e os caminhos atuais do BsiBot como fonte de verdade; não iniciar um banco vazio por agente nem deixar dados existentes para trás.
- Conversas, arquivos e comandos ficam no computador ou no servidor associado.
- Um cliente web ou móvel usa um servidor associado; não cria uma cópia pública dos dados.
- O Worker Cloudflare mantém contas, avatares, configurações de host, associações, convites e sessões lógicas.
- O site público e a API de contas usam os recursos Cloudflare existentes, após confirmar os alvos de implantação.
- O DNS exportado para `bsiautomacao.com.br` não contém o subdomínio `fron`. Não alterar DNS sem aprovação.

### Integração com o SistemaBSI

- O SistemaBSI usa MariaDB 12.3 **(informado pelo responsável)**.
- O Fron tem banco, usuário e, de preferência, instância próprios. Não compartilha tabelas com o SistemaBSI.
- A integração é por API. Se não houver API no início, usar um usuário somente de leitura, limitado a visões criadas para o Fron, de preferência em uma réplica.
- O Fron nunca grava no banco do SistemaBSI.
- Partes do SistemaBSI informadas pelo responsável: `sistema-app`, `processo-app`, `apptablet`, o agente de sincronismo e o servidor Java. A análise do código será somente leitura, na retomada do Fron.

### Hospedagem

- Desenvolvimento no computador local.
- O site público e a API de contas usam Cloudflare.
- Os bancos SQLite de cada agente ficam no PC do usuário. O local do runtime do agente ainda precisa ser definido para cada modo de execução.
- O banco não aceita conexão direta pela internet.
- O endereço `fron.bsiautomacao.com.br` usa a zona `bsiautomacao.com.br` no Cloudflare. O DNS fornecido não contém um registro `fron`; não alterar registros sem autorização.

## 8. Dados, segurança e LGPD

- Consentimento antes de guardar contatos, com opção de exclusão.
- Política de privacidade e termos de uso próprios.
- Dados isolados por empresa.
- Chaves e senhas fora do código e dos registros.
- Definir se arquivos de clientes podem ser enviados a um modelo externo **(a confirmar)**. Se não puderem, usar modelo local ou instalação no servidor do cliente.

## 9. Validação térmica

- O Fron apoia a análise. A decisão e a liberação são de um profissional habilitado.
- O perfil validado de cada produto precisa ser informado. Não há valores padrão.
- Todo relatório mostra os dados usados, o método de cálculo e quem aprovou.
- O acesso ao equipamento é somente leitura.

## 10. Uso não comercial

- Não exibir preços, planos pagos, ofertas comerciais, assinaturas ou valores monetários no site, no aplicativo ou nas mensagens do Fron.
- Não incluir cadastro de pagamento nem fluxos de compra na entrega do Fron.
- Manter somente os controles técnicos necessários para proteger serviços e limitar o consumo de recursos.

## 11. Marca e imagens

- Marca do produto: FronBot. Nome do primeiro assistente: Fron. O responsável informa que já verificou a marca.
- 12 robôs com "BSI" no peito e uma animação do Fron caminhando.
- Os arquivos originais trazem marcação de origem C2PA que cita o Canva.
- Segundo os Termos do Produto de IA do Canva, de 30/11/2026, o resultado gerado é de quem o criou, salvo quando incorpora material da biblioteca do Canva. É proibido remover informação de origem de conteúdo de IA.
- Pendências: gravar a informação de origem nas imagens editadas, guardar os originais e informar nos créditos que os robôs foram gerados com IA.
- O primeiro visual usou como referência uma foto de banco de imagens. Avaliar com especialista antes de registrar marca.

## 12. Fases e critérios de aceite

| Fase | Entrega | Pronto quando |
|---|---|---|
| 1. Protótipo do site | Páginas e cadastro simulado, local | O visual e os textos estão aprovados |
| 2. Bot web | Chat, arquivos e um fluxo com aprovação | Um usuário conclui a tarefa do início ao fim |
| 3. Módulo autoclave | CSV, F0, desvios e relatório | Os resultados conferem com cálculos de referência feitos por um responsável técnico |
|| 4. Contas e acesso | Cadastro e limites técnicos | Um usuário autorizado entra e conclui um teste não comercial |
|| 5. Publicação | `fron.bsiautomacao.com.br` | Testes, textos legais e backup prontos |
| 6. Integração | API com o SistemaBSI | O SistemaBSI usa o Fron em um caso real |
| 7. Computador | Aplicativo Electron para Windows, Mac e Linux | Instaladores assinados no Windows e notarizados no Mac, e pacote para Linux |

### Aplicativo de computador

- O processamento do agente continua no servidor. O aplicativo é a interface.
- Começa quando houver necessidade real: arquivos locais, bandeja do sistema, notificações ou rede sem internet.
- Exige certificado de assinatura de código no Windows e conta Apple Developer no Mac, com build em macOS.
- O aplicativo Electron existente será adaptado para a identidade Fron, sem perder compatibilidade com os dados locais.

## 13. Riscos

| Risco | Resposta |
|---|---|
| Preservar a licença e os dados do BsiBot | Manter PolyForm Noncommercial 1.0.0 e preservar caminhos e protocolos compatíveis |
| Consumo excessivo de modelo | Limitar chamadas e monitorar o uso técnico |
| Resposta errada do modelo | Cálculos em código, material oficial e aprovação humana |
| Dados sensíveis em modelo externo | Decidir antes da fase 2 |
| Mudança de DNS afetar o site ou o e-mail da empresa | Criar apenas o registro do subdomínio e conferir antes de salvar |
| Consulta do bot pesar no banco do SistemaBSI | Usar API ou réplica, com limite de tempo e de resultados |

## 14. Decisões pendentes

1. Setores-alvo.
2. Material oficial do SistemaBSI.
3. Fornecedor do modelo de IA.
4. Dados podem ou não sair da empresa.
5. Hospedagem: nuvem ou servidor próprio.
6. Nome e pasta do repositório. Sugestão: `C:\FronBot`.

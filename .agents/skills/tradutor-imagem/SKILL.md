---
name: tradutor-imagem
description: Traduz textos em inglês dentro de imagens (prints, memes, infográficos, documentos) para o português brasileiro, substituindo o texto original mantendo a cor de fundo aproximada. Use sempre que o usuário pedir para traduzir uma imagem ou alterar texto dentro dela.
---

# Tradutor e Editor de Texto em Imagens

Quando o usuário fornecer uma imagem e pedir para traduzir do inglês para o português ou alterar textos nela, siga exatamente este fluxo:

## Passo 1: Análise e Tradução (Visão)
1. Use sua capacidade nativa de visão para ler todo o texto em inglês presente na imagem.
2. Traduza cada bloco de texto para um **português brasileiro natural e adaptado ao contexto** (evite traduções literais robóticas).
3. Tente manter o tamanho da frase traduzida próximo ao tamanho do texto original para não estourar o layout.

## Passo 2: Execução do Script de Edição
Execute o script Python localizado na pasta desta skill (`scripts/processar_imagem.py`) ou crie um script temporário baseado nele para:
1. Detectar as coordenadas exatas (`bounding boxes`) dos textos usando `easyocr` ou `pytesseract`.
2. Capturar a cor predominante ao redor da caixa de texto (amostragem de borda) para preencher/apagar o texto em inglês sem deixar blocos brancos feios.
3. Escrever o texto traduzido em português dentro da mesma caixa, ajustando automaticamente o tamanho da fonte (`font_size`) para caber na largura original.

Uso do script:
- `python scripts/processar_imagem.py entrada.png saida_ptbr.png '{"Hello": "Olá"}'` detecta os textos com `easyocr` e troca cada texto cujo original está no dicionário (inglês -> português). Texto fora do dicionário não é alterado.

## Passo 3: Verificação Visual
1. Após gerar a nova imagem (ex: `saida_ptbr.png`), **visualize a imagem gerada** (se o ambiente permitir) ou verifique se houve sobreposição de texto.
2. Se algum texto ficou cortado ou ilegível, ajuste o tamanho da fonte ou quebre a linha manualmente e rode novamente.
3. Entregue o arquivo final ao usuário junto com uma lista em texto da tradução feita (De -> Para).

## Dependências Necessárias
Caso o ambiente não possua as bibliotecas, instale antes de rodar:
`pip install opencv-python pillow easyocr numpy`

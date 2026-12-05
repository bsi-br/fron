---
name: editar-texto-imagem
description: Altera, substitui ou atualiza textos dentro de imagens preservando o estilo visual, alinhamento e legibilidade. Use quando o usuário pedir para trocar texto em banners, posts, thumbnails, placas ou fotos.
---

# Edição de Texto em Imagens

## 1. Diagnóstico antes de alterar
Antes de gerar ou modificar o arquivo, identifique e informe ao usuário:
- **Texto atual** a ser removido/substituído e **novo texto** exato (respeitando acentuação e caixa alta/baixa).
- **Tipo de imagem**:
  - *Arte/layout com fundo sólido, gradiente ou tipografia limpa* -> priorize edição programática (ex.: Python + Pillow) ou máscara/inpainting para manter bordas nítidas e fidelidade às cores.
  - *Foto real, cena complexa ou perspectiva/iluminação* -> use modelo de edição de imagem/inpainting com máscara na área do texto para manter iluminação, textura e perspectiva.
- **Estilo tipográfico**: família de fonte aproximada, tamanho, cor, sombra/contorno e alinhamento.

## 2. Regras de execução
- **Nunca invente textos** que o usuário não pediu.
- **Evite "cara de IA"**: mantenha margens, respiro e contraste altos (legibilidade).
- **Verificação visual**: após gerar a saída, abra/inspecione a imagem resultante e confira se há cortes, erros ortográficos, sobreposição ou distorção.
- Se a fonte original não estiver disponível localmente, informe a substituição usada e ofereça ajuste fino de tamanho ou posição.

## 3. Formato de entrega
- Entregue o arquivo final salvo e um resumo curto do que foi alterado.
- Se houver dúvida sobre posição exata ou fonte, faça a primeira versão com a melhor estimativa e liste os ajustes possíveis.

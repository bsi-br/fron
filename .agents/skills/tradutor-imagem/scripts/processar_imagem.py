import sys
import json
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import easyocr

def obter_cor_fundo_e_texto(img_cv, bbox):
    """Estima a cor do fundo pegando a mediana das bordas da caixa de texto."""
    (tl, tr, br, bl) = bbox
    x_min = max(0, int(min(tl[0], bl[0])) - 2)
    y_min = max(0, int(min(tl[1], tr[1])) - 2)
    x_max = min(img_cv.shape[1], int(max(tr[0], br[0])) + 2)
    y_max = min(img_cv.shape[0], int(max(bl[1], br[1])) + 2)

    recorte = img_cv[y_min:y_max, x_min:x_max]
    if recorte.size == 0:
        return (255, 255, 255), (0, 0, 0)

    # Pega pixels das bordas do recorte para achar a cor do fundo
    bordas = np.concatenate([
        recorte[0, :], recorte[-1, :],
        recorte[:, 0], recorte[:, -1]
    ], axis=0)
    
    cor_fundo_bgr = np.median(bordas, axis=0).astype(int)
    cor_fundo_rgb = (int(cor_fundo_bgr[2]), int(cor_fundo_bgr[1]), int(cor_fundo_bgr[0]))

    # Define texto preto ou branco baseado na luminância do fundo
    luminancia = (0.299 * cor_fundo_rgb[0] + 0.587 * cor_fundo_rgb[1] + 0.114 * cor_fundo_rgb[2])
    cor_texto_rgb = (0, 0, 0) if luminancia > 128 else (255, 255, 255)

    return cor_fundo_rgb, cor_texto_rgb

def ajustar_fonte(draw, texto, largura_max, altura_max, caminho_fonte="arial.ttf"):
    """Reduz a fonte até que o texto caiba na caixa original."""
    tamanho = max(10, int(altura_max * 0.85))
    while tamanho > 8:
        try:
            fonte = ImageFont.truetype(caminho_fonte, tamanho)
        except IOError:
            fonte = ImageFont.load_default()
            return fonte
        
        bbox = draw.textbbox((0, 0), texto, font=fonte)
        largura_texto = bbox[2] - bbox[0]
        if largura_texto <= largura_max:
            return fonte
        tamanho -= 1
    return fonte

def substituir_textos(caminho_entrada, caminho_saida, dicionario_traducao):
    """
    dicionario_traducao: dict no formato {"texto em ingles": "texto em portugues"}
    """
    reader = easyocr.Reader(['en'], gpu=False)
    resultados = reader.readtext(caminho_entrada)

    img_cv = cv2.imread(caminho_entrada)
    img_pil = Image.open(caminho_entrada).convert("RGB")
    draw = ImageDraw.Draw(img_pil)

    for (bbox, texto_detectado, confianca) in resultados:
        # Procura correspondência aproximada no dicionário fornecido pelo Claude
        texto_traduzido = None
        for orig, trad in dicionario_traducao.items():
            if orig.lower().strip() in texto_detectado.lower().strip() or texto_detectado.lower().strip() in orig.lower().strip():
                texto_traduzido = trad
                break
        
        if not texto_traduzido:
            continue

        (tl, tr, br, bl) = bbox
        x_min, y_min = int(tl[0]), int(tl[1])
        x_max, y_max = int(br[0]), int(br[1])
        largura = x_max - x_min
        altura = y_max - y_min

        cor_fundo, cor_texto = obter_cor_fundo_e_texto(img_cv, bbox)

        # Apaga o texto original pintando com a cor de fundo detectada
        draw.rectangle([x_min - 2, y_min - 2, x_max + 2, y_max + 2], fill=cor_fundo)

        # Escreve o novo texto ajustado
        fonte = ajustar_fonte(draw, texto_traduzido, largura, altura)
        draw.text((x_min, y_min), texto_traduzido, fill=cor_texto, font=fonte)

    img_pil.save(caminho_saida)
    print(f"Imagem salva com sucesso em: {caminho_saida}")

if __name__ == "__main__":
    # Uso: python processar_imagem.py entrada.png saida.png '{"Hello": "Olá"}'
    entrada = sys.argv[1]
    saida = sys.argv[2]
    traducoes = json.loads(sys.argv[3])
    substituir_textos(entrada, saida, traducoes)

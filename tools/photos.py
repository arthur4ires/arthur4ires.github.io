#!/usr/bin/env python3
"""
Pipeline de fotos do mural.

Como usar:
    1. Jogue suas fotos novas (jpg/png/webp, do tamanho que vierem) em:
           assets/images/photos/_novas/
    2. Rode:
           python3 tools/photos.py
    3. Commit e push.

O script redimensiona, converte pra webp, move pra pasta final e
reescreve js/photos.js com a lista (incluindo largura/altura, pra
grade nao "pular" enquanto carrega). Nao precisa editar nada na mao.
"""

import json
import os
import re
import shutil
import sys

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Falta a Pillow. Rode:  pip3 install Pillow")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTOS = os.path.join(ROOT, "assets", "images", "photos")
INBOX = os.path.join(PHOTOS, "_novas")
# Originais em tamanho cheio vao pra FORA do repositorio, ao lado dele.
ORIGINAIS = os.path.join(os.path.dirname(ROOT), "arthur4ires-fotos-originais")
LIST_FILE = os.path.join(ROOT, "js", "photos.js")

MAX_EDGE = 2048      # lado maior, em px. Cobre tela retina sem exagero.
QUALITY = 80         # qualidade webp
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".tif", ".tiff"}


def optimize(src, dest):
    """Le qualquer imagem, corrige rotacao do EXIF, reduz e salva em webp."""
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)      # respeita orientacao da camera
        im = im.convert("RGB")
        w, h = im.size
        scale = MAX_EDGE / max(w, h)
        if scale < 1:
            im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
        im.save(dest, "WEBP", quality=QUALITY, method=6)
        return im.size


def next_free_number():
    maior = 0
    for nome in os.listdir(PHOTOS):
        m = re.match(r"photo-(\d+)\.webp$", nome)
        if m:
            maior = max(maior, int(m.group(1)))
    return maior + 1


def main():
    os.makedirs(INBOX, exist_ok=True)
    os.makedirs(os.path.dirname(LIST_FILE), exist_ok=True)

    # --- 1. processa o que estiver na caixa de entrada ---
    entradas = sorted(
        f for f in os.listdir(INBOX)
        if os.path.splitext(f)[1].lower() in EXTS
    )
    n = next_free_number()
    for nome in entradas:
        src = os.path.join(INBOX, nome)
        destino = os.path.join(PHOTOS, "photo-%03d.webp" % n)
        antes = os.path.getsize(src)
        larg, alt = optimize(src, destino)
        depois = os.path.getsize(destino)
        print("  + %-34s -> %s  %5.1f MB -> %4.0f KB  (%dx%d)" % (
            nome[:34], os.path.basename(destino),
            antes / 1048576, depois / 1024, larg, alt))
        # Guarda o original fora do site (pasta ignorada pelo git).
        os.makedirs(ORIGINAIS, exist_ok=True)
        shutil.move(src, os.path.join(ORIGINAIS, nome))
        n += 1

    if not entradas:
        print("  (nenhuma foto nova em assets/images/photos/_novas/)")

    # --- 2. reescreve a lista ---
    fotos = []
    for nome in sorted(f for f in os.listdir(PHOTOS) if f.endswith(".webp")):
        caminho = os.path.join(PHOTOS, nome)
        with Image.open(caminho) as im:
            larg, alt = im.size
        fotos.append({
            "src": "assets/images/photos/" + nome,
            "w": larg,
            "h": alt,
        })

    linhas = ",\n".join(
        '  { src: %s, w: %d, h: %d }' % (json.dumps(f["src"]), f["w"], f["h"])
        for f in fotos
    )
    with open(LIST_FILE, "w", encoding="utf-8") as fh:
        fh.write(
            "// Gerado por tools/photos.py -- nao edite na mao.\n"
            "// Pra adicionar fotos: jogue em assets/images/photos/_novas/ e rode\n"
            "//     python3 tools/photos.py\n"
            "window.PHOTOS = [\n%s\n];\n" % linhas
        )

    total = sum(os.path.getsize(os.path.join(PHOTOS, os.path.basename(f["src"])))
                for f in fotos)
    print("\n  %d fotos no mural, %.1f MB no total." % (len(fotos), total / 1048576))
    print("  Lista escrita em js/photos.js")
    if entradas:
        print("  Originais em tamanho cheio guardados em " + ORIGINAIS)


if __name__ == "__main__":
    main()

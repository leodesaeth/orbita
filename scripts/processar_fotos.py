# Gera versão de detalhe (lado maior até 1600 px) e de grade (600 px de largura) em JPEG.
import sys, os
from PIL import Image, ImageOps
def processar(src, destino_base):
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    det = im.copy(); det.thumbnail((1200, 1600), Image.LANCZOS)
    det.save(destino_base + ".jpg", "JPEG", quality=82, progressive=True, optimize=False)
    g = im.copy(); g.thumbnail((600, 800), Image.LANCZOS)
    g.save(destino_base + "-grade.jpg", "JPEG", quality=78, progressive=True, optimize=False)
    return det.size
if __name__ == "__main__":
    pares = sys.argv[1:]
    for i in range(0, len(pares), 2):
        src, dst = pares[i], pares[i+1]
        tam = processar(src, dst)
        print(os.path.basename(dst), tam, os.path.getsize(dst+".jpg")//1024, "KB /", os.path.getsize(dst+"-grade.jpg")//1024, "KB")

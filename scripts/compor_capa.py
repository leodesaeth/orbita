# Monta a capa: cenário gerado + tênis real recortado, com sombra e luz ajustadas.
import sys
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

cenario_path, tenis_path, saida, cx, base_y, largura = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), float(sys.argv[5]), float(sys.argv[6])
ESC = 2  # trabalha em 2x para suavizar bordas
bg = Image.open(cenario_path).convert("RGB")
W, H = bg.size[0] * ESC, bg.size[1] * ESC
bg = bg.resize((W, H), Image.LANCZOS)

tenis = Image.open(tenis_path).convert("RGBA")
lw = int(largura * W)
lh = int(tenis.size[1] * lw / tenis.size[0])
tenis = tenis.resize((lw, lh), Image.LANCZOS)

# Luz: cena escura com spot vindo da direita -> escurece levemente e mais à esquerda
rgb = tenis.convert("RGB")
rgb = ImageEnhance.Brightness(rgb).enhance(0.86)
rgb = ImageEnhance.Contrast(rgb).enhance(1.08)
arr = np.array(rgb).astype(np.float32)
grad = np.linspace(0.72, 1.0, lw)[None, :, None]   # esquerda mais escura
vert = np.linspace(1.0, 0.9, lh)[:, None, None]    # base um pouco mais escura
arr = (arr * grad * vert).clip(0, 255).astype(np.uint8)
tenis_luz = Image.fromarray(arr).convert("RGBA")
tenis_luz.putalpha(tenis.getchannel("A"))

x0 = int(cx * W - lw / 2)
y0 = int(base_y * H - lh)

# Sombra difusa (elipse) + sombra de contato
sombra = Image.new("L", (W, H), 0)
som = Image.new("L", (int(lw * 1.05), int(lh * 0.13)), 0)
from PIL import ImageDraw
ImageDraw.Draw(som).ellipse([0, 0, som.size[0], som.size[1]], fill=235)
sombra.paste(som, (int(cx * W - som.size[0] / 2), int(base_y * H - som.size[1] * 0.55)))
sombra = sombra.filter(ImageFilter.GaussianBlur(18 * ESC / 2))
contato = Image.new("L", (W, H), 0)
alpha = tenis.getchannel("A")
# silhueta da sola achatada como sombra de contato
sil = alpha.resize((lw, max(2, int(lh * 0.05))))
contato.paste(sil, (x0, int(base_y * H - sil.size[1] * 0.6)))
contato = contato.filter(ImageFilter.GaussianBlur(5 * ESC / 2))
som_total = np.maximum(np.array(sombra), np.array(contato)).astype(np.float32) / 255.0
bga = np.array(bg).astype(np.float32) * (1 - 0.92 * som_total[..., None])
bg = Image.fromarray(bga.clip(0, 255).astype(np.uint8))

bg.paste(tenis_luz, (x0, y0), tenis_luz)

# Leve granulação para integrar o tênis à foto do cenário
ruido = np.random.default_rng(7).normal(0, 3.2, (H, W, 1))
final = (np.array(bg).astype(np.float32) + ruido).clip(0, 255).astype(np.uint8)
Image.fromarray(final).save(saida, quality=92)
print("ok", W, H, "tenis", lw, lh, "em", x0, y0)

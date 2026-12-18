# Capa (hero) da ORBITA

- `cenario.jpg`: cenário criado por IA (parede de concreto, grafite verde-lime, base vazia). Versão de prévia, 1024 × 576.
  A versão em resolução cheia (1280 × 720) pode substituir este arquivo.
- `airmax-recorte.png`: o Nike Air Max azul-marinho da loja, recortado da foto real (sem fundo e sem caixa).

Para montar de novo (Python com Pillow, numpy e scipy):

```
python scripts/compor_capa.py design/capa/cenario.jpg design/capa/airmax-recorte.png capa.jpg 0.75 0.722 0.40
```

Parâmetros: centro horizontal do tênis (0–1), linha da base (0–1), largura do tênis (0–1).
Versão do celular: recorte o cenário de x=384 a 1024 e use `0.5 0.722 0.74`.

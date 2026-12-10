# Imagens oficiais

Coloque nesta pasta apenas arquivos oficiais, fornecidos pelo cliente.

## Arquivos esperados

| Arquivo | Uso | Observações |
| --- | --- | --- |
| `logo.svg` (ou `.png`) | Cabeçalho e rodapé | Preferir SVG. Se for PNG, usar fundo transparente e no mínimo 2× a altura de exibição (≈ 360 px de largura). |
| `dr-laerte-lima-retrato.webp` | Hero e seção "Sobre" | Retrato vertical, proporção 4:5, mínimo 880 × 1100 px. Gerar também `.avif` para melhor performance. |

## Como ativar

Depois de adicionar os arquivos, informe os caminhos em `src/config/clinic.ts`:

```ts
logo: "/images/logo.svg",
doctorPhoto: "/images/dr-laerte-lima-retrato.webp",
```

Enquanto os campos estiverem vazios, o site usa um monograma institucional "LL" e um
espaço reservado com o aviso "Fotografia oficial em breve". Nenhuma imagem genérica é
exibida como se fosse o médico.

## Otimização recomendada

- Converter fotos para WebP/AVIF (ex.: `cwebp -q 82 original.jpg -o dr-laerte-lima-retrato.webp`).
- Manter o arquivo abaixo de ~250 KB.
- Não aplicar filtros, recortes agressivos ou retoques que alterem a aparência real.

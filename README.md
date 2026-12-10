# Dr. Laerte Lima — Clínica Médica

Site institucional de página única para o **Dr. Laerte Lima** (Clínica Médica, Alagoinhas — BA),
com conversão centralizada no WhatsApp.

## Stack

- **React 19** + **TypeScript** (modo estrito)
- **Vite 8**
- **Tailwind CSS 4** (tokens via `@theme`, sem arquivo de configuração)
- **Framer Motion** (animações de entrada com respeito a `prefers-reduced-motion`)
- **Radix Dialog** (modal acessível e menu mobile com foco aprisionado)
- **Lucide React** (ícones)
- Fonte **Montserrat Variable** auto-hospedada via `@fontsource-variable/montserrat`

## Como rodar

```bash
npm install
npm run dev      # ambiente local
npm run build    # checagem de tipos + build de produção
npm run preview  # pré-visualizar o build
npm run typecheck
```

O build gera a pasta `dist/`, pronta para publicação estática (Vercel, Netlify, etc.).

## Estrutura

```
├─ index.html                 # SEO, Open Graph, JSON-LD
├─ public/
│  ├─ favicon.svg
│  ├─ robots.txt
│  ├─ sitemap.xml
│  └─ images/                 # logo e retrato oficiais (ver README interno)
└─ src/
   ├─ App.tsx                 # composição das seções
   ├─ main.tsx
   ├─ config/clinic.ts        # FONTE ÚNICA dos dados e do link do WhatsApp
   ├─ hooks/                  # useScrolled, useActiveSection
   ├─ lib/                    # cn(), constantes de animação
   ├─ styles/globals.css      # tokens, utilitários e animações
   └─ components/
      ├─ header.tsx           # 01
      ├─ hero.tsx             # 02
      ├─ about.tsx            # 03
      ├─ services.tsx         # 04
      ├─ attendance.tsx       # 05
      ├─ commitment.tsx       # 06
      ├─ faq.tsx              # 07
      ├─ final-cta.tsx        # 08
      ├─ footer.tsx           # 09
      ├─ whatsapp-button.tsx  # botão flutuante
      ├─ appointment-provider.tsx
      ├─ doctor-portrait.tsx
      ├─ logo.tsx
      ├─ reveal.tsx
      ├─ whatsapp-glyph.tsx
      └─ ui/                  # button, dialog, icon, section-heading
```

## Configuração (obrigatório antes de publicar)

Todo o conteúdo institucional e o contato ficam em **`src/config/clinic.ts`**.

| Campo | Situação | O que fazer |
| --- | --- | --- |
| `whatsappNumber` | **Pendente** | Informar somente dígitos com DDI + DDD, ex.: `5571999999999`. |
| `crm` | **Pendente** | Informar o registro profissional. |
| `address` | **Pendente** | Informar rua, bairro, CEP quando confirmados. |
| `professionalBiography` | **Pendente** | Substituir o texto institucional provisório. |
| `logo` | **Pendente** | Ex.: `/images/logo.svg`. |
| `doctorPhoto` | **Pendente** | Ex.: `/images/dr-laerte-lima-retrato.webp`. |
| `siteUrl` | **Provisório** | Confirmar o domínio oficial. |

### Comportamento do agendamento

- **Com número configurado:** todos os botões de agendamento abrem
  `https://wa.me/<número>?text=<mensagem>` em uma nova aba.
- **Sem número configurado:** nenhum link falso é gerado. Os botões abrem um aviso
  acessível informando que o canal está em configuração.

## SEO

- Título, descrição, canonical, Open Graph e Twitter Card em `index.html`.
- `robots.txt` e `sitemap.xml` em `public/`.
- Dados estruturados `Physician` e `FAQPage` com apenas informações confirmadas.
- Ao definir o domínio definitivo, atualizar: `canonical`, `og:url`, `@id` do JSON-LD,
  `robots.txt`, `sitemap.xml` e `siteUrl` em `clinic.ts`.
- Quando houver uma imagem oficial 1200 × 630 px, adicionar `og:image` e
  `twitter:image` em `index.html`.

## Acessibilidade

- Skip link, landmarks semânticos, hierarquia de títulos.
- Menu mobile e modal com foco aprisionado (Radix) e fechamento por `Esc`.
- FAQ com `aria-expanded`, `aria-controls` e região rotulada.
- Foco visível em todos os elementos interativos.
- `prefers-reduced-motion` respeitado em CSS e nas animações do Framer Motion.

## Publicação na Vercel

1. Envie o projeto para um repositório Git.
2. Na Vercel, importe o repositório.
3. Framework preset: **Vite** · Build: `npm run build` · Output: `dist`.
4. Configure o domínio definitivo e atualize as URLs citadas na seção de SEO.

## Conteúdo pendente (não inventado)

CRM, número de WhatsApp, endereço completo, biografia oficial, logo, fotografias,
domínio definitivo e imagem Open Graph. Até a confirmação, o site não publica esses
dados e não simula um agendamento funcional.

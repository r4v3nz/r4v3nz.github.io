# Portfólio r4v3nz

Portfólio de Vinicius Rodrigues, em português (`/`) e inglês (`/en/`). Site estático em [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # tipos
npm run build    # gera dist/
npm run cv       # gera os currículos em PDF (precisa de Chromium)
```

| Arquivo | Conteúdo |
| --- | --- |
| `src/content/site.ts` | Textos nos dois idiomas |
| `src/content/cases.ts` | Estudos de caso |
| `src/content/stack.ts` | Tecnologias, com logos do [Simple Icons](https://simpleicons.org) |
| `src/content/resume.ts` | Currículo em português e inglês |
| `src/content/model.ts` | Curva do modelo de aprovação, agregada do teste offline |
| `src/lib/mark.ts` | Animação do nome na abertura |
| `src/styles.css` | Identidade e movimento |

O elemento central da identidade é o **pacote**, um quadrado que forma o nome na abertura, percorre os fluxos dos projetos e a linha da carreira e encerra a página.

Cada envio para `main` publica o site em https://r4v3nz.github.io pelo GitHub Actions. Em outro endereço, defina `SITE_URL` no build.

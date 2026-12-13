# Davi Silva Dias — Portfólio

Portfólio pessoal: desenvolvimento web, sistemas e marketing digital.

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # versão de produção em dist/
npm run preview  # testar o build
```

## Editar conteúdo

Tudo fica em `src/data/`. Não é preciso mexer nos componentes.

| Arquivo | O que tem |
|---|---|
| `profile.ts` | nome, frase principal, textos, foto e cidade |
| `socials.ts` | WhatsApp, e-mail, Instagram, LinkedIn e GitHub |
| `projects.ts` | projetos e cases: imagem, galeria, objetivo, o que foi feito (modelos no fim do arquivo) |
| `skills.ts` | habilidades (sem níveis) |
| `services.ts` | serviços |
| `timeline.ts` | trajetória: formação, cursos, trabalhos |

- Imagens de projetos ficam em `public/images/projetos/`. A galeria de um case é a lista `gallery` do projeto.
- Cada case tem endereço próprio: `/#case/<id>` (dá para mandar o link direto).
- A cor de destaque é `--color-accent`, em `src/index.css`.
- Contatos vazios ficam escondidos automaticamente.
- Os avisos amarelos só aparecem em `npm run dev`. No site publicado eles somem.

## Estrutura

```
src/
  data/                 conteúdo editável
  components/
    layout/             Navbar, Footer, botão do WhatsApp
    sections/           Hero, Sobre, Habilidades, Projetos, Serviços, Trajetória, Contato
    projects/           destaque, card e case dos projetos
    ui/                 Button, Icon, Reveal, Spotlight, BrowserFrame, Portrait…
```

## Publicar

Funciona em Vercel ou Netlify sem configuração extra: build `npm run build`, pasta `dist`.

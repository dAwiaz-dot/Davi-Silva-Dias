# Portfólio de Davi Silva Dias

Portfólio de um estudante de Ciência da Computação na Unifenas com experiência prática em sites e sistemas. O projeto em destaque é o sistema de gestão da Naná Modas.

## Executar localmente

Requer Node.js compatível com a versão do Vite declarada no projeto.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

O build verifica os tipos e gera os arquivos estáticos em `dist/`. O repositório tem scripts de desenvolvimento, build e prévia.

## Atualizar o conteúdo

| Arquivo | O que editar |
| --- | --- |
| `src/data/profile.ts` | Apresentação, fotos e caminho do PDF. Preencha `availability` quando o status estiver confirmado. |
| `src/data/socials.ts` | E-mail, WhatsApp, LinkedIn e GitHub. |
| `src/data/projects.ts` | Categorias, informações dos cases, fotos e links. |
| `src/data/skills.ts` | Experiência prática, estudos e conhecimentos complementares. |
| `src/data/timeline.ts` | Graduação, cursos e certificados. O campo `url` aceita o link público de um certificado. |
| `public/curriculo.pdf` | Versão para download do currículo. |
| `index.html` | Título, descrição e apresentação em prévias de links. |

Para adicionar um projeto acadêmico ou pessoal, use as categorias `academicos` e `pessoais`. O filtro da página mostra as categorias que têm projetos. `featured: true` destaca o projeto principal.

Use capturas de um ambiente de demonstração sem dados de clientes, credenciais ou informações comerciais internas. As imagens ficam em `public/images/projetos/`. Preencha `alt` com o que aparece na captura.

## Como o site funciona

- **React e TypeScript.** Os componentes de `src/components/` recebem os dados de `src/data/`. O TypeScript verifica, por exemplo, se cada projeto usa uma categoria válida.
- **Tailwind.** A paleta, as fontes e as animações estão em `src/index.css`. As classes responsivas controlam as colunas, a tipografia e o menu conforme a largura da tela.
- **Cases.** Cada projeto pode ser compartilhado pelo endereço `/#case/<id>`. O React lê o trecho que vem depois de `#` e abre um `<dialog>` nativo. O navegador oferece navegação pelo histórico, controle de foco e fechamento por Escape.
- **Pré-renderização.** No build, o React gera o HTML inicial e o script `scripts/prerender.mjs` o insere em `dist/index.html`. O conteúdo chega no HTML, e o React conecta as interações quando o JavaScript termina de carregar. Essa etapa se chama hidratação.

## Vercel

Use `npm run build` como comando de build e `dist` como diretório de saída. O site publicado é estático. A prévia local pode ser usada para revisar as mudanças antes de publicar.

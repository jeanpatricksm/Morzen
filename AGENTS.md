# AGENTS.md — Morzen

Guia para agentes que trabalham neste repositório. Leia antes de mexer no visual do site.

## Projeto

- Site institucional da Morzen (software sob medida, construído em público).
- **Vite + Preact** com prerender (`@preact/preset-vite` + `preact-iso`). Sem Next, React, Tailwind ou shadcn — mantenha o projeto enxuto.
- Ícones: `lucide-preact`; logos de marca (Instagram/LinkedIn/GitHub) em `src/components/brand-icons.tsx`.
- Fontes self-hosted via `@fontsource` (Anton, Archivo, Italiana).
- Formulário envia via `fetch` para o Formspree (`mbgjrgwq`).
- `npm run dev` / `npm run build` (gera `dist/`: HTML pré-renderizado por rota + sitemap, robots, 404.html e imagens OG via `scripts/postbuild.mjs`).
- Preact 11: estilos inline numéricos NÃO ganham "px" automático e atributos SVG vão em kebab-case (`text-anchor`, `font-size`).
- Rotas: `/` (home), `/new_project` (formulário em 5 etapas), `/servicos/:slug`, 404.
- Mocks de referência ficam em `mocks/`. A home atual segue a "Versão 2" aprovada no canvas do Claude Design (dez/2026); o formulário e as páginas de serviço seguem a mesma linguagem (os mocks antigos são só histórico).

## Direção visual aprovada (redesign 2026)

Home (V2, dez/2026): hero com céu de nuvens animadas (WebGL) e vidro líquido; página majoritariamente clara (`#f7f7f4`), alternando com o lilás-acinzentado (`#ebe9f4`) e fechando em escuro (`#17151b`). Títulos editoriais em serifa fina, texto em Archivo.

### Paleta — NÃO mudar

As cores são a única coisa mantida do site antigo. Use só estas (tokens em `src/styles/mz.css`):

| Token | Valor | Uso |
|---|---|---|
| `--mz-paper` | `#f7f7f4` | fundo principal |
| `--mz-paper-2` | `#ebe9f4` | fundos lilás-acinzentados |
| `--mz-ink` | `#17151b` | texto, botões pretos |
| `--mz-violet` | `#6445d8` | acento principal da marca |
| `--mz-violet-deep` | `#201835` | roxo profundo |
| `--mz-lilac` / `--mz-lilac-2` | `#b9a8ff` / `#c8b9ff` | acentos suaves |

Não introduzir cores fora da paleta (nada de azul cobalto, rosa, laranja etc.).

### Tipografia

- **Anton** — só para o "MORZEN" gigante do hero.
- **Archivo** — fonte de texto e de títulos pesados (manifesto em caixa alta, peso 800).
- **Italiana** — serifa fina para títulos editoriais da home.
- **No formulário (`/new_project`) use fonte normal (Archivo)** em títulos, opções e campos. A serifa fina fica difícil de ler ali; no máximo uma palavra de destaque no painel lateral.

## Ressalvas do dono (seguir sempre)

1. **Ícones: sempre chevrons, nunca flechas.** Use `ChevronRight`/`ChevronLeft`/`ChevronDown` do lucide. Nada de `→ ← ↓ ↗` nem `ArrowRight`/`ArrowUpRight`/`ArrowLeft`.
2. **Use ícones** (lucide-react) para dar apoio visual a botões, serviços, redes sociais etc.
3. **Hero sem efeito de hover com código** (testado e rejeitado) e sem animação ao rolar para fora. Só as nuvens se movem.
4. **Sem faixa de palavras correndo abaixo do hero e sem "MORZEN" gigante no rodapé** (removidos a pedido).
5. **Sem estrela decorativa (sparkle) solta** ao lado de elementos.
6. **Fotos dos fundadores (Jean e Diego) sem filtro/tinta roxa.** Tinta roxa só em imagens decorativas, nunca nas fotos de pessoas.
7. **Projetos: o foco é a capacidade, não o cliente.** A seção responde "O que fazemos?": *conseguimos fazer landing pages*, *conseguimos fazer apps iOS*. O projeto real aparece só como "Exemplo · …".
   - Ana Júlia Advogada (https://anajuliavilelaadvogada.com/) → **landing page**.
   - EOS Fit (https://eosfit.com.br/) → **app iOS** (mostrar dentro de um iPhone).
   - Bélier (https://jeanpatricksm.github.io/CREDSAN/) → **landing page** de cliente real.
   - Grimo → rede social para leitores (exemplo de app/produto).
   - Ritma → **sistema** para clínicas, produto próprio da Morzen (não é cliente).
8. **Seção de projetos = arco de cartazes** (`project-arc.tsx`): arrasta, gira sozinho quando visível, nome grande do projeto embaixo. **Prints de landing ficam só num card arredondado, nunca dentro de moldura de navegador** (sem bolinhas/barra de URL).
9. **Cards de escolha no formulário precisam deixar claro o que é a imagem** — uma linha explicando o tipo ("Site / landing page · ex.: …") e o mesmo visual das abas de serviço da home (print em card arredondado, painel ilustrativo, iPhone). Sem moldura de navegador.
10. **Navbar em cápsula** (referência do dono: enxovaly.com): no topo é larga e sem fundo; ao rolar encolhe para uma cápsula de vidro flutuante (920px) com logo, menu e botão preto. Sem o selo "Construindo ao vivo" na navbar (removido a pedido). Seções com `z-index` alto por dentro precisam de `isolation: isolate` para não passar por cima dela.
11. Não inventar clientes, depoimentos, números ou métricas. Só usar o que existe (Ana Júlia, Bélier, EOS Fit, Grimo, Ritma, fundadores). O dashboard da home é marcado como "painel ilustrativo".
    Rodapé: só razão social + CNPJ (Morzen Tecnologia Ltda · 70.111.496/0001-56); endereço e telefone do CNPJ são fiscais e não aparecem.
12. Sempre conferir o resultado no navegador (screenshot) antes de dizer que está pronto — inclusive se nada sobrepõe texto.
13. Mocks/protótipos em HTML vão em `mocks/`.
14. Copy em português do Brasil.
15. **Copy: manter a essência e os textos do site original** (https://morzen.com.br/), que já eram otimizados para SEO. O redesign muda o visual, não a mensagem. Frases-chave a preservar: "Sistemas, sites e aplicativos para empresas, construídos com você", "Atendemos todo o Brasil e, presencialmente, o Vale do Paraíba", "Não escondemos o processo", "Software que respeita o problema antes de escolher a tecnologia", "A identidade nasce de quem está construindo", "Acompanhe nossa construção", CTA "Conversar sobre um projeto". O `<h1>` precisa conter a descrição (não só "Morzen"); metadata/JSON-LD em `lib/seo.ts` não mudam sem motivo.

## Performance e acessibilidade (manter)

- Nada de bibliotecas pesadas: antes de adicionar uma dependência, veja se dá para resolver com CSS/HTML nativo (ex.: menu mobile é `<dialog>`).
- Animações ligadas a mouse/scroll atualizam variáveis CSS ou `style` direto, limitadas por `requestAnimationFrame` — nunca `setState` a cada evento.
- O `<h1>` do hero não pode começar invisível (prejudica LCP); animação de entrada só em elementos secundários.
- Conteúdo que troca sozinho (abas de serviços, pilha de landings, arco de projetos) para quando a pessoa interage e respeita `prefers-reduced-motion`. Loops de animação só rodam com a seção visível (IntersectionObserver).
- Imagens: webp, com `width`/`height` e `loading="lazy"` abaixo da dobra; fotos dos fundadores em 720/1280px com `srcset` (a home exibe a ~540px, então 420px fica borrado; as originais estão no commit `aab24e8`). `*_about_pic.webp` (420px) é só para avatares.
- Sem sourcemaps no build de produção.
- Ao mudar conteúdo, atualize `LAST_MODIFIED` em `scripts/postbuild.mjs` (sitemap).

## Estrutura do código

- `index.html` + `src/main.tsx` — entrada, rotas (`preact-iso`) e função `prerender`.
- `src/lib/head.ts` — title/description/canonical/OG/Twitter/robots por rota (SEO). `src/lib/seo.ts` e `src/lib/services.ts` — dados.
- `src/styles/mz.css` — todos os estilos (classes `mz-*`).
- `src/components/` — `navbar.tsx` (menu mobile em `<dialog>` nativo), `footer.tsx` (prop `dark` depois do `closing.tsx`), `closing.tsx` (fechamento escuro), `sky.tsx` (céu com nuvens WebGL de `lib/sky-clouds.ts`: home, serviços e formulário), `brand-icons.tsx`.
- `src/pages/home/*` — home: `hero.tsx`, `services-tabs.tsx` (exporta `ServiceVisual`, usado também nas páginas de serviço), `dashboard-illustration.tsx`, `project-arc.tsx`, `process.tsx` (linha do tempo), `use-scroll-progress.ts` (variáveis `--v`/`--f` de scroll), `index.tsx` (fundadores, dúvidas).
- `src/pages/service.tsx` — páginas `/servicos/:slug` (JSON-LD Service/FAQ/Breadcrumb).
- `src/pages/new-project/*` — formulário; pontuação em `qualify.ts`, opções em `projects.ts`.
- `src/pages/not-found.tsx` — 404.
- Novas rotas que não são linkadas pela home precisam entrar em `additionalPrerenderRoutes` no `vite.config.ts` e no `getHead`.

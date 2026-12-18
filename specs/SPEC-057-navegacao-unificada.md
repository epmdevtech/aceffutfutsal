# SPEC-057 — Navegação global unificada

```yaml
id: SPEC-057
status: implemented
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-18
owner: EPMDEVTECH
created: 2026-12-18
updated: 2026-12-18
related: [SPEC-047, SPEC-040, SPEC-056]
adrs: [ADR-0002, ADR-0004]
tasks: [TASK-062]
```

## Discovery (G1) e baseline

Missão humana ACEFFUT-UNIFIED-NAVIGATION. Perfil Lean para o recorte, com autonomia A2 do projeto. Branch `develop` sincronizada em `d67afd7`. A stack real é React 19, TypeScript, Tailwind 4 e Vite com pré-renderização por rota; o mesmo Header gera HTML estático e a interface React. Os links carregam documentos completos, com histórico nativo e BrowserRouter para a aplicação. Não há Astro ClientRouter.

| Comportamento atual | Fonte / contrato |
| --- | --- |
| Header fixo e reserva de altura estável | `src/components/layout/Header.tsx`, `src/styles/globals.css`, SPEC-047 |
| Topo branco, 72/88 px; compacto 60/64 px | `--header-height-*`; sentinelas 80/24 px em único IntersectionObserver, suspenso com menu aberto |
| Escudo oficial com redução proporcional | `aceff-crest-v2.webp`, `--header-logo-size-*`; transição de 280 ms |
| Frosted glass, sombra e acabamento inferior | fundo branco 94%/90%, blur 10/14 px, saturação 120%/125%, linha dourada de 1 px com opacidade 0,5 |
| Navegação | `src/app/site-navigation.ts`; rotas elegíveis Início, Sobre, Formação, Equipe, Conquistas, Notícias, Galeria, Apoiadores; CTA /matriculas |
| Rota ativa | `aria-current=page` para destino exato; `location` para Notícias em matéria individual |
| Microinterações | linhas independentes de 2 px, cor bordô em hover/foco/ativo, foco global visível |
| Breakpoints | desktop a partir de 1280 px; altura/escudo variam em 360, 640 e 768 px |
| Mobile | painel branco abaixo do Header, foco no primeiro link, Escape, overflow do body bloqueado, fechamento ao perder foco e a partir de 1280 px |
| Tokens | `--hero-wine`, `--hero-gold`, `--brand-deep`, `--hero-cream`, `--font-display` (Barlow Condensed), `--motion-ease` |
| Integrações | `BrandPreloader` na Home, com proteção inicial e timeout; retorno ao topo oculto com menu aberto via CSS; Scroll Reveal restrito ao conteúdo |
| QA existente | `tests/e2e/header-adaptive.spec.ts`, `header-navigation.spec.ts`, `brand-preloader.spec.ts` |

## Design (G2)

Referências comportamentais: [Limelight Nav](https://21st.dev/@jahed/components/limelight-nav) e [Mobile Menu](https://21st.dev/@f0rextasy/components/mobile-menu). Referência visual humana fornecida em `Navegação ACEFFUT em desktop e mobile.png`, conferida em 18/12/2026: marca à esquerda, linha dourada sob o item desktop, painel vinho escuro com divisor, links off-white, barra lateral dourada, geometria à direita, CTA dourado e Instagram.

- Desktop: marca e CTA originais, links centralizados em Barlow Condensed 17–20 px, indicador dourado único de 2–3 px abaixo do texto; CSS custom properties, atualização por rota, hover, foco, resize e compactação; sem cálculo por scroll. Manter foco independente e fallback estático.
- Mobile: painel fullscreen bordô em `<dialog>` nativo, fora do contexto do filtro do Header, com marca branca, X, divisor dourado, links off-white de 28–40 px, rota ativa dourada com barra lateral, geometria tática decorativa à direita, CTA dourado e Instagram oficial. Altura dinâmica, safe areas e scroll interno. Manter CTA fechado, destinos e ordem reais. Texto funcional de pelo menos 11 px e alvos de 44 px.
- Movimento: curva institucional, hambúrguer/X 200–250 ms, painel 300–400 ms na entrada e 200–280 ms na saída, links com deslocamento de 12–20 px e stagger de 35–50 ms limitado a 250 ms. Reduced Motion elimina animações. Sem dependências novas ou integração com Scroll Reveal.
- Acessibilidade: foco preso ao modal, fundo inerte, scroll preservado, fechamento por X, Escape, link, rota e breakpoint, restauração de foco e estado do Header; fallback estático pelo rodapé e CTA, com controle móvel funcional sem JS se compatível com o design.

## Aceite (G3)

- Preservar integralmente os efeitos e dimensões adaptativas da SPEC-047, CTA, âncoras e voltar ao topo.
- Um indicador compartilhado acompanha rota, hover e teclado, recalculando em resize e final da compactação; Notícias ativo em matérias.
- Menu mobile fullscreen com identidade visual de referência, geometria, CTA e Instagram oficial, links provenientes da fonte compartilhada, sem overflow ou duplicação acessível.
- Validar teclado, foco, scroll lock/restauração, Escape, navegação, troca de breakpoint, Reduced Motion, preloader e ausência de interferência com Scroll Reveal.
- QA Playwright direcionada em 390×844, 768×1024, 1024×768 e 1440×900, quatro capturas (desktop topo/compacto, mobile fechado/aberto), build, typecheck e Impeccable se disponível.
- Sem commit, push, merge ou deploy.

## Gates

G1/G2/G3 registrados a partir da instrução humana explícita para executar a missão via SDD e da referência visual enviada por Elessandro em 18/12/2026. G4 concluído na REV-058; G5 aguardando revisão e aceite humano.

# REV-058 — Navegação global unificada

| Campo | Registro |
| --- | --- |
| Escopo | [SPEC-057](../specs/SPEC-057-navegacao-unificada.md) · [TASK-062](../tasks/TASK-062-navegacao-unificada.md) |
| Candidato | Alterações locais na `develop` sobre `d67afd7` |
| QA | Playwright Chromium, build público e prévia local, sem alterações de dependências |
| G5 | Pendente de revisão e aceite humano |

## Evidências visuais

| Estado | Captura |
| --- | --- |
| Desktop 1440 × 900, topo | [desktop-topo.png](../docs/audits/unified-navigation/desktop-topo.png) |
| Desktop 1440 × 900, compacto | [desktop-compacto.png](../docs/audits/unified-navigation/desktop-compacto.png) |
| Mobile 390 × 844, fechado | [mobile-fechado.png](../docs/audits/unified-navigation/mobile-fechado.png) |
| Mobile 390 × 844, aberto | [mobile-aberto.png](../docs/audits/unified-navigation/mobile-aberto.png) |

## Checagens

- Desktop: estados, fundo branco, transparência, blur, sombra, linha dourada inferior, escudo, histerese 80/24 px, CTA, retorno ao topo e âncoras. Limelight por rota, ponteiro e teclado, resize e compactação.
- Mobile: diálogo fullscreen, links e CTA, Instagram, foco circular, fechamento por X/Escape/link/breakpoint, scroll lock/restauração, movimento reduzido, viewport pequena e fallback estático.
- Integração: Preloader, Scroll Reveal, navegação por histórico e matéria individual com `aria-current="location"` preservado.
- Inspeção visual e CSS computado em 320, 390, 768, 1024, 1280 e 1440 px: sem overflow do documento/Header; sem overflow do diálogo nos quatro viewports mobile; tamanho da localização entre 11 e 12 px em Sobre, links desktop 18 px, CTA do Header 44–48 px, CTA mobile 56 px. Links mobile 36,3 px e alvo 53,2 px no ensaio a 844 px de altura.
- Contrastes calculados com estilos computados: off-white / vinho escuro 14,53:1; dourado / vinho escuro 7,85:1; bordô / branco 11,07:1; localização no pior fundo composto de branco a 90% sobre preto 4,79:1. Geometria decorativa com 25% de opacidade e `aria-hidden`, sem glow.
- Impeccable: executável ausente no PATH e tentativa offline do CLI expirou. Polish/Critique não puderam ser executados. A inspeção direcionada acima substituiu a observação visual e de estilos; não há resultado automatizado do Impeccable.

## Resultados dos comandos

- Build público e typecheck passaram.
- ESLint e Prettier direcionados passaram.
- Primeiro ciclo completo de regressão: 79 aprovações, 11 saltos previstos em três projetos (Header adaptativo, navegação, Preloader, navegação unificada). Outros testes de integração afetados: 9 aprovados e 1 salto previsto.
- Reteste do ajuste final de restauração de foco/scroll: 39 aprovados, 2 saltos previstos e 1 falha de sincronização do teste, que rolava antes da montagem da aplicação. O teste passou a aguardar o estado de inicialização do Limelight e os 10 casos unificados reexecutados em dois projetos passaram.
- `pnpm build:prototype`: aprovado. Regressão de navegação na prévia com Equipe, Conquistas e Galeria: 8 aprovados.

## Parecer técnico

GO COM RESSALVAS para revisão humana G5: build e testes direcionados concluídos, com auditoria Impeccable indisponível e inspeção manual documentada. A entrega permanece local, aguardando aceite.

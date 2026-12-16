# SPEC-047 — Cabeçalho adaptativo com efeito fosco e acabamento dourado

```yaml
id: SPEC-047
title: Cabeçalho adaptativo com efeito fosco e acabamento dourado
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-16
created: 2026-12-16
updated: 2026-12-16
discovery: DISC-042
design: DESIGN-043
adrs: [ADR-0002, ADR-0004]
supersedes: null
tasks: [TASK-051]
```

## 1. Contexto e objetivo

O cabeçalho global é fixo e branco em todas as alturas de rolagem. A missão
pediu uma navegação adaptativa com efeito fosco e acabamento dourado. A stack
real é React 19 + Vite 6 com HTML estático (não Astro); a implementação usa os
recursos nativos e o componente compartilhado. [DESIGN-043](DESIGN-043-cabecalho-adaptativo.md)

## 2. Escopo e não-objetivos

| Dentro da entrega | Fora da entrega |
| --- | --- |
| Estados `default` e `compact` com histerese 80/24 px | Redesign do cabeçalho, novas rotas, textos ou destinos |
| Tokens de altura, escudo, fundo, blur, sombra, dourado e transição | Dependências externas, bibliotecas de scroll ou animação |
| Efeito fosco com fallback, linha dourada e foco visível | Animação contínua de blur, glow, gradientes ou neon |
| Responsividade, menu mobile, âncoras, voltar ao topo e movimento reduzido | Mudanças no Scroll Reveal, na Hero, no rodapé ou no formulário |
| Testes Playwright, capturas e métricas laboratoriais | Publicação, deploy, merge ou push |

## 3. Requisitos funcionais

| ID | Requisito | Prioridade |
| --- | --- | --- |
| RF-01 | No topo, o cabeçalho mantém fundo branco sólido, altura original e escudo original | must |
| RF-02 | Ao ultrapassar 80 px de rolagem, ativa `data-state="compact"`: altura 64 px (desktop) / 60 px (mobile), escudo ~80%, fundo branco translúcido, blur, sombra discreta e linha dourada de 1 px | must |
| RF-03 | Ao retornar abaixo de 24 px, restaura `default`; entre 24 e 80 px mantém o estado atual (histerese) | must |
| RF-04 | O indicador de rota ativa e o hover usam texto bordô e linha dourada, sem deslocar os itens | must |
| RF-05 | O CTA de matrículas preserva texto, destino, contraste e área interativa ≥ 44 px | must |
| RF-06 | O menu mobile mantém abertura, foco, Escape, bloqueio de scroll e suspende mudanças de estado enquanto aberto | must |
| RF-07 | Âncoras e o botão voltar ao topo permanecem utilizáveis; o cabeçalho não cobre o destino | must |
| RF-08 | Sem `IntersectionObserver`, o cabeçalho permanece em `default`; sem `backdrop-filter`, usa fundo opaco; sem JavaScript, o HTML inicial mantém marca, links e CTA, com navegação pelo rodapé | must |
| RF-09 | O Scroll Reveal continua restrito a `#main-content` e não prepara nem anima o cabeçalho | must |
| RF-10 | `prefers-reduced-motion` remove transições e mantém a troca de estado e todas as funções | must |

## 4. Requisitos não funcionais

| ID | Requisito | Critério |
| --- | --- | --- |
| RNF-01 | Acessibilidade WCAG 2.2 AA | Foco visível, semântica, contraste, teclado, reflow em 320 px e zoom 200% |
| RNF-02 | Desempenho | Sem nova requisição, sem polling, sem alteração contínua a cada pixel; CLS ≤ 0,1; sem tarefas longas novas |
| RNF-03 | Compatibilidade | Um único observador para o cabeçalho; limpeza em desmontagem; funcionamento na navegação e no histórico |
| RNF-04 | Manutenção | Reutilizar tokens, componente e gerador existentes; sem duplicar o HTML do cabeçalho |

## 5. Contrato e estados

- `header[data-state="default" | "compact"]`; estado inicial `default` no HTML estático e no React.
- Sentinela `start` em 80 px (deixa a viewport → `compact`) e `end` em 24 px (entra na viewport → `default`), absolutas em relação ao documento, fora do fluxo.
- Variáveis: `--header-height` (reserva estável), `--header-height-compact`, `--header-height-current`, `--header-logo-size`, `--header-logo-size-compact`, `--header-surface-background-compact`, `--header-backdrop-blur`, `--header-backdrop-saturate`, `--header-shadow-default`, `--header-shadow-compact`, `--header-transition-duration: 280ms`, `--header-transition-easing: cubic-bezier(0.22, 1, 0.36, 1)`.
- O espaço reservado (`--header-height`) não muda: sem deslocamento do conteúdo. A superfície `position: fixed` reduz a altura e revela o conteúdo atrás.
- O fundo translúcido é aplicado só à superfície; o conteúdo interno permanece opaco. A linha dourada é um pseudo-elemento de 1 px com opacidade 0,5 no compacto.

## 6. Critérios de aceite

| ID | Aceite | Verificação |
| --- | --- | --- |
| CA-01 | No topo, `data-state="default"`, altura 72/88 px, escudo original, fundo branco opaco, sem blur | Playwright em 390×844 e 1440×900 + capturas |
| CA-02 | Após 80 px, `compact`, altura 60/64 px, escudo menor, fundo translúcido, blur 10/14 px, sombra e linha dourada | Playwright medindo estilos computados e capturas |
| CA-03 | Entre 24 e 80 px o estado não oscila; abaixo de 24 px volta a `default` | Playwright com saltos 90→50→10 e 70→30 |
| CA-04 | Links ativos e hover em bordô com linha dourada; CTA preservado e ≥ 44 px | Playwright + capturas |
| CA-05 | Menu mobile abre/fecha, mantém foco/Escape e não muda de estado enquanto aberto | Playwright mobile |
| CA-06 | Âncora `#localizacao` não fica sob o cabeçalho; voltar ao topo retorna a `default` | Playwright |
| CA-07 | Fallback sem `IntersectionObserver` e sem JavaScript mantém navegação e CTA; sem overflow horizontal | Playwright com init script e `javaScriptEnabled: false` |
| CA-08 | `reduced-motion` remove transição e preserva troca de estado; sem erros de console; Scroll Reveal não toca o cabeçalho | Playwright + `pnpm lint`, `format:check`, `typecheck`, `audit:design`, `test`, `build`, `test:e2e` |

## 7. Riscos e dependências

| Item | Tratamento |
| --- | --- |
| `backdrop-filter` custa composição no mobile | Blur menor no mobile (10 px), sem transição de blur e sem animação contínua |
| Cabeçalho fixo e reserva estável | Manter `--header-height` como reserva; a redução revela conteúdo atrás sem layout shift |
| Sentinelas absolutas | `pointer-events: none`, `aria-hidden="true"`, fora do fluxo; posição não depende da altura do cabeçalho |
| Menu mobile aberto | Suspender o observador e usar a altura corrente no topo do painel |
| `backdrop-filter` ausente | `@supports not` com fundo branco sólido |
| Stack divergente da missão (Astro) | Documentado: projeto usa React/Vite; nenhuma migração introduzida |

## 8. Aprovação (G3)

| Campo | Valor |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-12-16 |
| Observações | Aprovação registrada a partir da instrução humana explícita para executar a missão pelo SDD do projeto. |
| Rastreabilidade | [DISC-042](DISC-042-navegacao-adaptativa.md) · [DESIGN-043](DESIGN-043-cabecalho-adaptativo.md) · [ADR-0002](../adr/0002-stack-frontend-ssg.md) · [ADR-0004](../adr/0004-sistema-de-movimento.md) |
| Tarefa | [TASK-051](../tasks/TASK-051-cabecalho-adaptativo.md) |

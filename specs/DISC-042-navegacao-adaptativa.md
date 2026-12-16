# DISC-042 — Navegação adaptativa do cabeçalho da Aceffut

```yaml
id: DISC-042
title: Navegação adaptativa do cabeçalho da Aceffut
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-16
created: 2026-12-16
updated: 2026-12-16
related: [DESIGN-043, SPEC-047]
```

## 1. Problema

O cabeçalho global é fixo, branco e ocupa a mesma altura do topo ao fim da
página. Ao rolar, ele consome espaço útil e não dialoga com a geometria tática
da Hero. A navegação precisa continuar visível, porém mais discreta e integrada
à direção de arte.

## 2. Contexto e usuários

| Item | Descrição |
| --- | --- |
| Usuários afetados | Visitantes das rotas públicas, responsáveis por matrícula e apoiadores |
| Contexto de uso | Navegação institucional em desktop, tablet e celular |
| Frequência | Toda visita ao site |
| Impacto atual | Cabeçalho constante de 72 px a 88 px; sem estado compacto nem acabamento dourado |

## 3. Tarefas principais (jobs to be done)

1. Quando rolo a página, quero que o cabeçalho continue acessível sem ocupar
   tanto espaço, para ler mais conteúdo.
2. Quando estou no topo, quero reconhecer imediatamente a marca e o CTA de
   matrículas, para iniciar a navegação.
3. Quando uso teclado ou leitor de tela, quero os mesmos destinos e o mesmo
   foco previsível em qualquer estado.

## 4. Restrições

- Técnicas: React 19 + Vite 6 + Tailwind 4, sem novas dependências. O projeto
  **não** usa Astro; a missão citou Astro, mas a stack real prevalece
  (`AGENTS.md` § 1). O HTML estático é gerado por `scripts/generate-pages.ts`
  com o mesmo componente `Header`.
- Acessibilidade: WCAG 2.2 AA, foco visível, movimento reduzido e leitura sem
  JavaScript.
- Performance: nenhuma requisição nova, sem polling, sem biblioteca de scroll.
- Governança: SPEC aprovada, TASK, evidências e G5 humano.

## 5. Métricas de sucesso

| Métrica | Baseline | Alvo | Como medir |
| --- | --- | --- | --- |
| Altura do cabeçalho no topo | 72 px / 88 px | Manter | Playwright |
| Altura compacta | 72 px / 88 px | 60 px / 64 px | Playwright |
| Escudo no topo | 32–52 px | Manter | Playwright |
| Escudo compacto | 32–52 px | ~80% do topo | Playwright |
| CLS | ≤ 0,012 | ≤ 0,1 | PerformanceObserver |
| Erros de console | 0 | 0 | Playwright |
| Overflow horizontal | 0 | 0 | Playwright |

## 6. Hipóteses

> ⚠️ Hipótese: o `backdrop-filter` a 14 px mantém a legibilidade dos links sobre
> a Hero fotográfica com fundo branco a 90%.
> Como validar: capturas sobre Hero, bordô, branco e off-white; contraste dos
> links e do CTA.

## 7. Desconhecidos

- [x] O cabeçalho atual é `position: fixed` com reserva em `--header-height`.
- [x] O menu mobile usa `hidden`, `aria-expanded`, foco no primeiro link e Escape.
- [x] O Scroll Reveal inicia em `#main-content`; o cabeçalho já está fora.
- [x] O botão voltar ao topo usa `IntersectionObserver` próprio e fica em `z-index: 30`.

## 8. Escopo inicial

**Dentro:**

- Estados `default` e `compact` com histerese (80 px / 24 px).
- Tokens de altura, escudo, fundo, blur, sombra, dourado, transição e z-index.
- Acabamento dourado de 1 px, indicador de rota ativa e foco.
- Responsividade, menu mobile, âncoras, voltar ao topo e movimento reduzido.
- Testes Playwright e evidências visuais.

**Fora:**

- Redesign do cabeçalho, novas rotas, novos textos, mudança de CTA ou do menu.
- Dependências externas, animação contínua de blur, parallax ou glassmorphism.
- Alterações no Scroll Reveal, na Hero ou no rodapé.

## 9. Aprovação (G1)

| Campo | Valor |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-12-16 |
| Observações | Instrução humana explícita na sessão para executar a missão de navegação adaptativa pelo SDD do projeto. |

# REV-057 — Abertura institucional da Home

```yaml
id: REV-057
task: TASK-061
spec: SPEC-056
type: design+code
reviewer: pendente (humano)
author: EPMDEVTECH
date: 2026-12-17
result: pending
```

| Campo | Registro |
| --- | --- |
| Ambiente | Build público servido em `127.0.0.1:5219` |
| G4 | Concluído |
| G5 | Pendente de Elessandro / EPMDEVTECH |

| Critério | Resultado |
| --- | --- |
| CA-01 | 18/18 testes novos em 390 × 844 e 1440 × 900: intro na primeira visita (animação da cortina `3s`), sessão marcada, reload e retorno sem repetição, rota interna e `/#galeria` sem intro. |
| CA-02 | Reduced motion e JavaScript desativado mantêm H1 e CTA visíveis. Escudo bloqueado não impede a Home; cortina sem `animationend` é removida pelo timeout de 3600 ms; Escape, Tab e roda interrompem em menos de 800 ms. |
| CA-03 | Header, Hero e Scroll Reveal funcionais após a intro, sem overflow e sem erros de página. Regressão direcionada: 90 testes aprovados, 1 falha de `AbortController` ausente corrigida e reexecutada com sucesso. |
| CA-04 | Filmstrip Web Animations pausado em 100, 300, 520, 610, 760, 1000, 1250 e 1420 ms nos dois viewports em `.sdd/evidencias/brand-preloader/`. Composição final centralizada, escudo oficial preservado, sem overflow. |
| CA-05 | Build, `prettier`, `eslint` direcionado e `typecheck` aprovados. Medição local (3 amostras, mesma build, 390 × 844): LCP mediana 588 ms com intro e 796 ms sem intro; CLS 0,0022 em ambos. Em 1440 × 900: LCP 656 ms com intro e 556 ms sem intro; CLS 0,0119 em ambos. |

## Observações

A referência foi adaptada para React/CSS/SVG nativo por ser a stack do projeto; não houve nova dependência. A intro termina adicionando ~3 s à apresentação visual da Home na primeira visita da sessão. A compactação de `brand-intro.ts` com cache de decisão evita dupla execução sob `StrictMode`; a correção do teste de `AbortController` removeu o uso obrigatório dessa API no preloader e na espera do Scroll Reveal.

## Correção pós-aprovação local

A Home pré-renderizada aparecia antes do overlay durante o carregamento do bundle. `index.html` passou a aplicar `brand-intro-pending` e um `body::before` vinho fixo apenas quando a intro vai executar; o `BrandPreloader` remove a classe ao montar. Novo teste Playwright com bundle atrasado confirma a cobertura antes do JS, sem exibir a Hero, e 18/18 testes passam nos dois viewports.

## Ajuste de ritmo pós-aprovação local

A abertura estava percebida como rápida demais. O ritmo foi ampliado para 3000 ms: contornos 0–1200 ms, escudo 950–1200 ms com permanência até 1600 ms, deslocamento e letras 1650–2250 ms (stagger 60 ms), cortina 2500–3000 ms. O timeout de segurança e a cobertura inicial passaram a 3600 ms. 18/18 testes Playwright aprovados.

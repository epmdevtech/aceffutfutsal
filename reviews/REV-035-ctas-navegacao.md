# REV-035 — CTAs e navegação

```yaml
id: REV-035
task: TASK-037
spec: SPEC-034
type: [design, code]
status: approved
date: 2026-12-04
```

Implementação revisada no commit `b0d41954889bf47646919ff7d0ba1fd156731445`. [Design](../specs/DESIGN-031-ctas-navegacao.md) · [Critérios](../specs/SPEC-034-ctas-navegacao.md)

## Evidências de QA

| Critério | Verificação |
| --- | --- |
| CA-CTA-01 | Apoiadores exibe a orientação comercial e entrega o link do Instagram institucional no HTML dos dois builds. Playwright abriu o destino configurado por teclado em nova aba protegida, com a resposta externa interceptada. O teste também verificou descrição da nova aba, foco e alvo de pelo menos 44 px. |
| CA-CTA-02 | Playwright confirmou uma ação por destino no card e na matéria, abriu pelo título e voltou pela trilha. O HTML pré-renderizado mantém o mesmo percurso. |
| CA-CTA-03 | O clique em “Ver opções de contato” chegou a `/matriculas#matricula`. A seleção de categoria e o retorno a `/formacao#categorias` passaram nos dois builds. |
| CA-CTA-04 | Verificados 19 destinos internos no build público e 36 na prévia. O HTML principal da Home pública coincide com o baseline. Playwright validou header, áreas temáticas, links legados e navegação sem JavaScript. |

- Playwright direcionado em 390 e 1366 px. Build público com 20 testes aprovados. Prévia com 18 aprovados e 2 exclusões esperadas do teste de isolamento do build público.
- Oito testes unitários de Apoiadores, TypeScript, ESLint, Prettier, validação de conteúdo e builds Vite + SSG concluídos. A leitura visual e a conferência de rolagem horizontal cobriram 320, 390, 1366 e 1920 px.
- Capturas locais. [Apoiadores no celular](../.sdd/ux-refinement-v2/evidencias/t02-apoiadores-mobile.jpg) · [Notícias no desktop](../.sdd/ux-refinement-v2/evidencias/t02-noticias-desktop.jpg)

## Parecer G5

Elessandro / EPMDEVTECH aprovou a revisão de design e código em 2026-12-04, em resposta à solicitação de aceite da entrega da T02 no commit `b0d4195`.

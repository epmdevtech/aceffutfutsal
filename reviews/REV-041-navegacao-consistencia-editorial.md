# REV-041 — Navegação global e consistência editorial

```yaml
id: REV-041
task: TASK-043
spec: SPEC-040
type: [design, code]
status: approved
date: 2026-12-04
```

[Design](../specs/DESIGN-037-navegacao-consistencia-editorial.md) · [Critérios de aceite](../specs/SPEC-040-navegacao-consistencia-editorial.md)

| Critério | Evidência |
| --- | --- |
| CA-01 | Marca e “Início” levam à Home. A navegação desktop e móvel preserva a entrada de Matrículas. Conquistas integra o menu e o footer somente no build que entrega a rota. |
| CA-02 | Playwright conferiu a página ativa, Notícias como seção ativa nas matérias, o skip link, Escape, foco e o histórico. A chegada a Conquistas na prévia foi exercitada por teclado. |
| CA-03 | O footer reúne navegação, contato e referências institucionais. “Ver polos e rotas” alcança a seção de Matrículas pelo HTML inicial. Transparência segue a disponibilidade da rota. O aviso de demonstração aparece na prévia em linha própria. O teste do crédito a EPM DevTech conferiu a abertura protegida e a distância do botão de retorno ao topo. |
| CA-04 | Sobre tem um único título de abertura. Formação reúne H1 e metodologia e mantém seus links. Home e Notícias compartilham o rótulo editorial de Conquistas. O FAQ cita os dois polos e leva ao endereço e mapa. |
| CA-05 | Inspeção em 320, 390, 768, 1024, 1279, 1280, 1366 e 1920 px nos dois builds. Header sem sobreposição no breakpoint, alvos medidos de pelo menos 44 px, contraste AA e ausência de rolagem horizontal. |

- Playwright em 390 e 1366 px. Público e prévia com 23 aprovados cada e um caso de menu móvel ignorado no perfil desktop de cada execução. Validação de conteúdo, builds Vite + SSG, TypeScript, ESLint e Prettier dos arquivos afetados passaram.
- Evidências locais. [Header desktop](../.sdd/ux-refinement-v2/evidencias/t09/previa-header-1280.jpg) · [Menu móvel](../.sdd/ux-refinement-v2/evidencias/t09/previa-menu-390.jpg) · [Footer público](../.sdd/ux-refinement-v2/evidencias/t09/publico-footer-1366.jpg) · [Footer de prévia](../.sdd/ux-refinement-v2/evidencias/t09/previa-footer-1366.jpg) · [Formação mobile](../.sdd/ux-refinement-v2/evidencias/t09/publico-formacao-390.jpg) · [Capturas e relatórios](../.sdd/ux-refinement-v2/evidencias/t09/)

## Parecer G5

Elessandro / EPMDEVTECH aprovou o G5 de design e código em 2026-12-05 para a entrega em `6a1d22d`.

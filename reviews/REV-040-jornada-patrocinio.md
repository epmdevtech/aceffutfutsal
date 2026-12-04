# REV-040 — Refinamento da jornada de patrocínio

```yaml
id: REV-040
task: TASK-042
spec: SPEC-039
type: [design, code]
status: approved
date: 2026-12-04
reviewer: Elessandro / EPMDEVTECH
scope: build público local e prévia prototype
commit: 5a3e6b1
```

[Design](../specs/DESIGN-036-jornada-patrocinio.md) · [Critérios e aceite editorial](../specs/SPEC-039-jornada-patrocinio.md)

| Critério | Evidência |
| --- | --- |
| CA-01 | A chamada na Home abre Apoiadores. As três marcas confirmadas carregaram com seus arquivos originais e proporções conferidas. A prévia mantém as regras de demonstração. |
| CA-02 | Os dois builds renderizam o título Sub-12 do Estadual Novo Futsal Paraná em 2025 e o registro histórico de mais de 150 inscritos em junho de 2024. Os dois registros incluem data e fonte. O HTML e os testes de rotas confirmaram a seleção vigente da Home, de Conquistas e de Projetos sociais. |
| CA-03 | Playwright percorreu Home → Apoiadores → Instagram por teclado e confirmou uma nova aba com `window.opener` nulo. O conteúdo de Apoiadores oferece apenas um link para o contato oficial. `/patrocinadores` responde 404 nos dois builds. |
| CA-04 | A cópia por teclado entregou o texto integral para empresas. Em falha, o navegador selecionou o mesmo texto e anunciou a orientação manual. O HTML inicial preserva mensagem e contato. A regressão da cópia em Matrículas passou. |
| CA-05 | Inspeção em 320, 375, 390, 768, 1024, 1366, 1440 e 1920 px. Alvos de 44 px, foco visível, contraste mínimo de 4,97:1 e ausência de rolagem horizontal. |

- Playwright com 18 aprovados em cada build em 390 e 1366 px. Quatro casos condicionais ao modo ou ao perfil de tela foram ignorados em cada execução. O destino do Instagram foi interceptado durante o teste.
- Vitest com oito aprovados na suíte de apoiadores. Validação de conteúdo, builds Vite + SSG, TypeScript, ESLint e Prettier dos arquivos afetados passaram.
- Evidências locais. [Apoiadores desktop](../.sdd/ux-refinement-v2/evidencias/t08/publico-apoiadores-1366.jpg) · [Apoiadores mobile](../.sdd/ux-refinement-v2/evidencias/t08/publico-apoiadores-390.jpg) · [Contato mobile](../.sdd/ux-refinement-v2/evidencias/t08/publico-contato-390.jpg) · [Capturas e relatórios](../.sdd/ux-refinement-v2/evidencias/t08/)

## Parecer G5

Elessandro / EPMDEVTECH aprovou o design e o código da T08 em 2026-12-04 para o commit `5a3e6b1`. O aceite cobre os builds público local e de prévia da SPEC-039.

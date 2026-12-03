# SPEC-009 — Refatorar cabeçalho, navegação e hero institucional

```yaml
id: SPEC-009
title: Refatorar cabeçalho, navegação e hero institucional
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
updated: 2026-11-25
discovery: DISC-009
design: DESIGN-009
adrs: [ADR-0002]
related: [TASK-012]
```

Substitui o cabeçalho escuro, a navegação de dez itens e o hero centralizado pela composição da referência aprovada. O escopo cobre cabeçalho, navegação principal e móvel, hero, faixa institucional, tipografia de exibição, testes e documentação. Demais seções, rotas, blog, formulário de matrícula, SEO e infraestrutura ficam fora da refatoração.

| ID | Requisito e verificação |
| --- | --- |
| RF-01 / CA-01 | Conferir cabeçalho branco fixo de 88 px, logotipo oficial, assinatura institucional, navegação horizontal, menu “Mais” e CTA “Matrículas” para `#matricula`, comparáveis à referência de 1440 px. |
| RF-02 / CA-02 | Conferir o Hero de 640 px com painel bordô iniciado a 94 px do topo, fotografia real à direita, título condensado nas três linhas especificadas, texto, CTA claro com seta e link secundário. |
| RF-03 / CA-03 | Conferir a faixa institucional logo abaixo do hero com as três informações e seus rótulos, separadores finos e leitura correta em todas as larguras. |
| RF-04 / CA-04 | Conferir a navegação móvel: botão “Abrir menu de navegação”, painel branco com os mesmos destinos, CTA de matrícula e fechamento por Escape, clique externo e retorno de foco. |
| RNF-01 / CA-05 | Validar WCAG 2.2 AA: um `h1`, marcos nomeados, foco visível, contraste, alvos de 44 px, `aria-expanded`/`aria-controls`, teclado e ausência de overflow entre 320 e 1920 px. |
| RNF-02 / CA-06 | Verificar doze viewports com capturas antes e depois, console limpo, integridade das imagens e requisições, e ausência de movimento para `prefers-reduced-motion`. |
| RNF-03 / CA-07 | Executar lint, tipos, conteúdo, auditoria de design, Vitest, Playwright e build. Preservar rotas, formulário, metadados, demais seções e textos institucionais fora do escopo. |

A fotografia usa `hero-champion.webp`, já usada na Home. Seu destaque nesta composição exige autorização de uso público. A tipografia Barlow Condensed é distribuída sob SIL OFL. A faixa etária de 5 a 17 anos e as seis categorias seguem o briefing e estão sujeitas a confirmação institucional antes da publicação definitiva.

G3 registrado a partir do brief de Elessandro / EPMDEVTECH de 2026-11-24 e da solicitação explícita de executá-lo.

Implementação e QA registrados na [auditoria](../docs/audits/HERO_NAVIGATION_REFACTOR.md).
Aceite G5 da entrega local registrado na [REV-011](../reviews/REV-011-hero-navegacao.md).

A autorização da Aceffut para a fotografia em destaque, a faixa de 5 a 17 anos e as seis categorias do Sub-07 ao Sub-17 foram confirmadas por Elessandro / EPMDEVTECH em 2026-12-03. [Registro das confirmações](../reviews/REV-011-hero-navegacao.md)

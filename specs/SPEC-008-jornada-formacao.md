# SPEC-008 — Refatorar Etapas da Formação Esportiva

```yaml
id: SPEC-008
title: Refatorar Etapas da Formação Esportiva
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
updated: 2026-11-24
discovery: DISC-008
design: DESIGN-008
adrs: [ADR-0002]
related: [TASK-011]
```

Recupera a composição apresentada no briefing aprovado para substituir a grade de seis blocos. O escopo cobre Formação, a passagem da categoria ao fluxo de contato existente, mídia, documentação e testes. Demais seções, lógica de envio, SEO, estilos globais e infraestrutura ficam fora da refatoração.

| ID | Requisito e verificação |
| --- | --- |
| RF-01 / CA-01 | Conferir cabeçalho editorial, três fases na linha, seis categorias em ordem e progresso da linha. SUB-11 inicia ativa, com um painel integrado comparável à captura de 18:53:09. |
| RF-02 / CA-02 | Cada categoria atualiza seleção, fase, faixa etária, foto, número, título, texto, competências e CTA sem recarregar. Preservar os conteúdos existentes e indicar seu caráter de referência. |
| RF-03 / CA-03 | Conferir o CTA e a categoria no fluxo existente. O formulário recebe a opção correspondente. O fallback Instagram mantém o perfil oficial e mostra a categoria de interesse ao visitante. |
| RF-04 / CA-04 | Conferir fotografias reais e enquadramento por estado na prévia. Publicação requer autorização de uso na seção. O foco na prévia usa indicadores qualitativos somente se confirmados. A demonstração visual sem dados recebe identificação própria. |
| RNF-01 / CA-05 | Validar WCAG 2.2 AA, alvo de toque, foco, teclado, anúncio da atualização, ausência de overflow e respeito ao movimento reduzido. |
| RNF-02 / CA-06 | Verificar nove viewports, seis estados, estabilidade visual, console, integridade da mídia e requisições. Inspecionar capturas antes e depois e comparar o SUB-11 com a referência. |
| RNF-03 / CA-07 | Executar lint, formato, tipos, conteúdo, auditoria, Vitest, Playwright e builds. Preservar rotas, formulário, metadados e superfícies fora do escopo. |

As faixas, metodologias da ACEFF e ênfases de cada etapa aguardam confirmação institucional. O uso das seis imagens na seção Formação foi autorizado e verificado no build público local.

G3 registrado a partir da especificação fornecida por Elessandro / EPMDEVTECH e da solicitação explícita de executá-la em 2026-11-24.

Implementação local e verificação registradas na [auditoria](../docs/audits/FORMATION_JOURNEY.md). Elessandro / EPMDEVTECH aprovou o G5 em 2026-11-24. [REV-010](../reviews/REV-010-jornada-formacao.md)

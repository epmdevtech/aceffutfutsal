# SPEC-036 — Conquistas e impacto social na Home

```yaml
id: SPEC-036
owner: EPMDEVTECH
created: 2026-12-04
status: verified
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-033
design: DESIGN-033
adrs: [ADR-0002]
tasks: [TASK-039]
```

Complementar a Home no escopo da T05 conforme o [DESIGN-033](DESIGN-033-autoridade-esportiva-home.md). Usar as mesmas seleções de Conquistas e Projetos sociais que o React e o SSG já recebem. Preservar páginas internas e os critérios das [SPEC-024](SPEC-024-acervo-esportivo.md), [SPEC-025](SPEC-025-integracao-editorial.md), [SPEC-026](SPEC-026-trajetorias-esportivas.md), [SPEC-027](SPEC-027-projetos-sociais.md) e [SPEC-031](SPEC-031-destinos-editoriais-da-home.md).

| Critério | Resultado verificável |
| --- | --- |
| CA-01 | Com os dados atuais, a prévia destaca o título estadual Sub-12 de 2025. Apresenta uma vez no bloco de resultados o terceiro lugar Sub-10 de 2026 e o vice Sub-13 de 2025, com competição, categoria e temporada. O link aponta para o acervo quando a rota estiver disponível. A seção editorial de Notícias mantém seu próprio destaque do catálogo. |
| CA-02 | A prévia resume o projeto de Toledo com o período de 2023–2024 e o aviso editorial. O link aponta para os registros históricos. Qualquer indicador elegível permanece associado ao seu período, e condições atuais dependem de confirmação. |
| CA-03 | Com o catálogo atual, o build público omite os blocos de resultados e impacto social. As seleções existentes governam a visibilidade em HTML e React. Se um tema não tiver conteúdo elegível, a Home omite seu bloco e o respectivo link contextual. |
| CA-04 | Os dois builds omitem o exemplo fictício e o link de trajetórias da Home. Um perfil real depende de confirmação da formação, etapas do percurso e autorização editorial. |
| CA-05 | Playwright confere diferenças entre os builds, links, leitura sem JavaScript, foco visível e o layout entre 320 e 1920 px. A foto de acervo usa texto alternativo fiel e indicação de contexto. |

Elessandro / EPMDEVTECH aprovou em 2026-12-04 o discovery, o design e a SPEC para o recorte da prévia. A publicação dos resultados e dos registros sociais depende de aceite editorial. [TASK-039](../tasks/TASK-039-autoridade-esportiva-home.md)

## Verificação de 2026-12-04

Critérios CA-01 a CA-05 verificados em `66ee24e`. Elessandro / EPMDEVTECH aprovou o G5 para a prévia local. [Parecer G5](../reviews/REV-037-autoridade-esportiva-home.md#parecer-g5)

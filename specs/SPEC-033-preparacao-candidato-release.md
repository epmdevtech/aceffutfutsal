# SPEC-033 — Preparação do candidato público a release

```yaml
id: SPEC-033
owner: EPMDEVTECH
created: 2026-12-03
status: verified
adrs: [ADR-0002]
tasks: [TASK-036]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Preparar localmente o candidato público de referência `1.0.0` conforme o [fluxo de release](../workflows/release.md). A aprovação em conversa de 2026-12-03 cobre a matriz de inclusão, o levantamento de pendências e um checklist atualizado. O [checklist anterior](../docs/RELEASE-1.0.0.md) permanece como registro do candidato `6cf6cbe`.

| ID | Critério verificável |
| --- | --- |
| CA-REL-01 | Relacionar as rotas, os conteúdos e as regras de exclusão do recorte público aos respectivos IDs de SPEC, TASK e REV. Identificar os pareceres G5 existentes, os pendentes e as autorizações institucionais aplicáveis. |
| CA-REL-02 | Preparar o checklist conforme o [modelo de release](../templates/release-check.md), com evidências do artefato, referência de versão, estado do Git, campos do SHA a validar e procedência das pendências de CI, licença e infraestrutura. |
| CA-REL-03 | Documentar verificações do artefato público, testes de publicação e condições de rollback. Manter explícitas as confirmações do responsável operacional, do destino anterior e do G6. |

O escopo é documental e local. Aprovação de release, commit, push, tag, mudanças de infraestrutura, deploy e promoção de conteúdo da prévia ficam fora desta entrega.

Elessandro / EPMDEVTECH aprovou a preparação documental em 2026-12-03, conforme a [REV-034](../reviews/REV-034-preparacao-candidato-release.md#parecer-g5).

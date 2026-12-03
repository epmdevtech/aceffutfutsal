# TASK-036 — Preparação do candidato público a release

```yaml
id: TASK-036
owner: EPMDEVTECH
created: 2026-12-03
status: done
spec: SPEC-033
profile: default
```

Aplicar a [SPEC-033](../specs/SPEC-033-preparacao-candidato-release.md). Inventariar o `dist` validado na TASK-035, conferir a relação com o checkout local e preparar um checklist de release com as decisões e verificações ainda necessárias. Conservar o checklist do candidato `6cf6cbe` como registro histórico. Registrar o resultado na REV-034.

## Handoff — 2026-12-03 — TASK-036

```yaml
task: TASK-036
spec: SPEC-033
from: preparação documental
to: consolidação dos aceites do candidato
state: concluída
```

- **Feito.** Inventário público verificado contra o artefato da regressão. Matriz de escopo, aceites, pendências, roteiro de verificação e rollback registrada no [checklist do candidato](../docs/RELEASE-1.0.0-CANDIDATO.md). Critérios documentais conferidos na [REV-034](../reviews/REV-034-preparacao-candidato-release.md).
- **Aceite.** G5 documental aprovado por Elessandro / EPMDEVTECH em 2026-12-03. [REV-034](../reviews/REV-034-preparacao-candidato-release.md#parecer-g5)
- **Decisão.** Manter `1.0.0` como versão de referência. Usar `dist` inspecionado como evidência local e o checklist de `6cf6cbe` como histórico. [SPEC-033](../specs/SPEC-033-preparacao-candidato-release.md)
- **Risco.** As alterações do checkout ainda precisam ser relacionadas a um SHA de release. O timeout da prévia e a dispersão de LCP seguem descritos na REV-033 para avaliação do candidato.
- **Próximo passo.** Resolver os pareceres aplicáveis ao recorte público e as pendências de licença, autorizações, SHA e infraestrutura da seção 4 do checklist antes do G6.
- **Arquivos tocados.** Checklist do candidato, documentos da SPEC-033, TASK-036 e REV-034, `PROJECT.md`, `knowledge/stack.md` e inventário local.

# TASK-035 — Regressão integrada dos builds locais

```yaml
id: TASK-035
owner: EPMDEVTECH
created: 2026-12-03
status: done
spec: SPEC-032
profile: default
```

Executar a [SPEC-032](../specs/SPEC-032-regressao-integrada.md). Reproduzir a divergência da 404 no Playwright e adequar somente sua expectativa à [SPEC-030](../specs/SPEC-030-host-canonico-metadados.md). Registrar os resultados dos builds, da matriz de testes, do QA de navegador e de Docker na REV-033. Para achados fora do escopo do ajuste aprovado, registrar evidência e impacto para avaliação separada.

## Handoff — 2026-12-03 — TASK-035

```yaml
task: TASK-035
spec: SPEC-032
from: implementação e QA
to: preparação de release
state: concluída
```

- **Feito.** Reproduzida e ajustada a asserção de robots da 404. Executadas as suítes dos dois modos, verificações HTTP em Docker, capturas comparativas, jornadas acessíveis e medição móvel do build público. [REV-033](../reviews/REV-033-regressao-integrada.md)
- **Aceite.** G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03. [REV-033](../reviews/REV-033-regressao-integrada.md#parecer-g5)
- **Decisão.** Aplicar a diretiva esperada do modo conforme a SPEC-030. Usar contêineres e relatórios separados para evidenciar o build público e a prévia.
- **Riscos.** O caso de compactação da galeria excedeu 30 s na rodada concorrente e passou isolado. A primeira das três amostras móveis de LCP ficou acima de 2,5 s.
- **Próximo passo.** Preparar o candidato público e manter no checklist os resultados da regressão, a estabilidade dos testes e a validação de desempenho em carregamento frio.
- **Arquivos tocados.** `tests/e2e/design.spec.ts`, artefatos SDD da TASK-035, `PROJECT.md`, `knowledge/stack.md` e evidências locais.

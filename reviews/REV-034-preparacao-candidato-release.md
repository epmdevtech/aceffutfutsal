# REV-034 — Preparação do candidato público a release

- [SPEC-033](../specs/SPEC-033-preparacao-candidato-release.md)
- [TASK-036](../tasks/TASK-036-preparacao-candidato-release.md)
- [Checklist do candidato público 1.0.0](../docs/RELEASE-1.0.0-CANDIDATO.md)
- G5 da preparação documental aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

| Critério | Evidência |
| --- | --- |
| CA-REL-01 | A matriz cobre as oito rotas de `dist`, os dados reservados à prévia e as regras compartilhadas. O inventário confirmou 12 fotos, três marcas, ausência dos retratos demonstrativos e o canal de Matrículas no Instagram. G5, aceite editorial e direitos de uso estão discriminados nas linhas de cada superfície. |
| CA-REL-02 | O checklist tem a versão de referência, o `HEAD` e as referências locais do Git, a origem das pendências e os campos para o SHA de release, CI, licença e infraestrutura. A inspeção de `dist` reproduziu o resumo SHA-256 da REV-033. A comparação do checklist histórico com `HEAD` confirmou igualdade byte a byte. |
| CA-REL-03 | O checklist descreve a verificação de `dist`, as rotas e jornadas pós-publicação, os gatilhos de rollback e os campos de responsável, versão anterior, tempo alvo e registro G6. |

O inventário e os resultados dos testes anteriores correspondem ao mesmo artefato local. A análise de infraestrutura está baseada na configuração do repositório. Os G5 de outras entregas, as autorizações institucionais, o SHA e os dados de produção dependem de confirmação para que o candidato avance. [Inventário verificado](../.sdd/evidencias/preparacao-release/dist-inventario.json) · [QA da TASK-035](REV-033-regressao-integrada.md)

## Parecer G5

Elessandro / EPMDEVTECH aprovou em conversa, em 2026-12-03, o checklist e o levantamento do candidato da TASK-036. O parecer encerra a preparação documental. Os demais aceites seguem registrados no checklist de release.

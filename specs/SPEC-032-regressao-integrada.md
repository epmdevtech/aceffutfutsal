# SPEC-032 — Regressão integrada dos builds locais

```yaml
id: SPEC-032
owner: EPMDEVTECH
created: 2026-12-03
status: verified
adrs: [ADR-0002]
tasks: [TASK-035]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Executar a Fase 06 conforme o [plano incremental](../.sdd/06-plano-implementacao.md) e a [linha de base de QA](../.sdd/10-plano-testes.md). Verificar o mesmo checkout no build público e na prévia combinada. A aprovação registrada em conversa cobre o diagnóstico e o ajuste da expectativa do teste de 404 conforme a [SPEC-030](SPEC-030-host-canonico-metadados.md). Alterações na interface, no conteúdo, nas dependências e na configuração de publicação ficam fora do escopo.

| ID | Critério verificável |
| --- | --- |
| CA-QA-01 | Executar validação de conteúdo, auditoria de design, lint, formato, TypeScript, Vitest e os dois builds. Rodar a matriz Playwright aplicável em ambos os modos, com totais, falhas, motivos dos pulos e relatórios por modo. O teste de 404 valida a diretiva de indexação que corresponde a cada build. |
| CA-QA-02 | Servir os dois artefatos atuais em Docker na porta estrita 5219. Verificar rotas elegíveis, 404, ativos, canonical, sitemap e robots via HTTP. Conferir no pacote público a ausência de rotas, artigos, retratos e referências cujo conteúdo continua restrito à prévia. |
| CA-QA-03 | Comparar a Home nas oito larguras da linha de base. Capturar em 390 e 1440 px as páginas do fluxo principal e as rotas condicionais. Verificar hierarquia, reflow, teclado, foco, contraste, movimento reduzido e acesso sem JavaScript. Registrar o resultado com leitor de tela para matrículas e galeria ou documentar o cenário pendente e a limitação do ambiente. |
| CA-QA-04 | Repetir três medições móveis de LCP e CLS na Home pública com o perfil da linha de base. Registrar condições e valores. Consolidar resultados e achados reproduzíveis com evidência, impacto e próximo passo na revisão. |

Elessandro / EPMDEVTECH aprovou o G5 da TASK-035 em 2026-12-03. A [REV-033](../reviews/REV-033-regressao-integrada.md) preserva a matriz original, o reteste e as medições apresentadas no aceite.

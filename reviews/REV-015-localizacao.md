# REV-015 — Onde fica a ACEFF

```yaml
id: REV-015
task: TASK-016
spec: SPEC-013
type: design+code
reviewer: Elessandro / EPMDEVTECH
author: Codex
date: 2026-11-25
result: approved
reviewed_at: 2026-12-03
```

- [x] Comparação com a referência em 1440 px. A área útil começa em x=100 e y=104 px e mede 1240 px. Colunas de 561 e 623 px com 56 px de intervalo. Mapa e conteúdo começam e terminam juntos. A cartografia posiciona Centro ao norte de Jardim Panorama.
- [x] Geografia conferida pelo resultado identificado da [Academia AER Sadia](https://www.google.com/maps?cid=6143356983916467421) em Av. Egydio Gerônymo Munaretto, 4000, CEP 85911-000, e pelo [mapa publicado pelo Colégio Incomar](https://colegioincomar.com.br/localizacao/). O resultado genérico do mapa antigo apontava para outro trecho da avenida. As rotas novas usam endereço completo e o identificador específico de cada local.
- [x] Mosaicos reais do OpenStreetMap carregados em 320, 390, 768, 1024 e 1440 px. Dois marcadores inteiros no quadro inicial, zoom, deslocamento por teclado e controle de toque conferidos. Sem overflow horizontal ou erros de console nas capturas.
- [x] Playwright conferiu seleção nos dois sentidos, abertura de rota em nova aba com destino interceptado, cópia integral dos dois endereços e mensagem em falha. Link direto para a seção conferido na prévia.
- [x] Contraste de 11,07:1 no título branco sobre bordô, 5,22:1 no dourado e 9,18:1 no endereço suavizado. Tipagem, ESLint, Prettier e build da prévia passaram.
- [x] Aceite humano G5 registrado em 2026-12-03.

Capturas e medições na [TASK-016](../tasks/TASK-016-localizacao.md).

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da implementação de polos, mapa e ações de localização no recorte local apresentado. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)

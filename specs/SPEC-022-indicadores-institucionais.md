# SPEC-022 — Indicadores institucionais da Aceffut

```yaml
id: SPEC-022
owner: EPMDEVTECH
created: 2026-12-02
status: verified
discovery: DISC-021
design: DESIGN-021
adrs: [ADR-0002]
tasks: [TASK-025]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-02
```

Aplicar o [DESIGN-021](DESIGN-021-indicadores-institucionais.md) em `/sobre`. A aprovação atual cobre os dois indicadores na prévia local `prototype`. A liberação editorial para o build público é específica por registro.

- **CA-IND-01:** `/sobre` exibe os dois registros aprovados, com “Mais de 850” e “Mais de 150”, contexto e fonte. Os períodos são dezembro de 2025 e junho de 2024, respectivamente.
- **CA-IND-02:** Vite e SSG selecionam os mesmos registros conforme o aceite editorial. Registros autorizados exclusivamente para a prévia ficam fora do HTML e do JavaScript do build público. Ambos os builds mantêm as âncoras de cronologia e pilares.
- **CA-IND-03:** a lista responde em uma ou duas colunas, com ordem estável, foco visível, contraste AA e leitura do HTML com JavaScript desativado. A página mantém um H1 e o H2 da seção descreve o conteúdo.
- **CA-IND-04:** os links levam às duas fontes verificadas. A faixa do Hero conserva o escopo da Home compacta aprovada.

Aceite para implementação na prévia local registrado na conversa em 2026-12-02.

## Verificação de 2026-12-03

Aceite da implementação local nos dois modos. Os indicadores em revisão permanecem restritos à prévia. [Parecer G5](../reviews/REV-023-indicadores-institucionais.md#aceite-de-2026-12-03).

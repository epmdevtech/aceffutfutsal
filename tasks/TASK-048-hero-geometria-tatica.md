# TASK-048 — Implementar e validar a Hero com geometria tática

```yaml
id: TASK-048
title: Implementar e validar a Hero com geometria tática
status: done
owner: EPMDEVTECH
spec: SPEC-044
profile: default
created: 2026-12-13
updated: 2026-12-15
```

G1, G2 e G3 aprovados. O recorte está no [DESIGN-040](../specs/DESIGN-040-hero-geometria-tatica.md) e na [SPEC-044](../specs/SPEC-044-hero-geometria-tatica.md). O baseline público de `cc59c03` e a prévia aprovada estão disponíveis na porta registrada 5219.

## Escopo

Aplicar composição angular somente na Hero da Home, adaptar os testes de enquadramento, contraste e interação e registrar as evidências. Preservar cabeçalho, faixa, acervo e as demais superfícies.

## Verificação

Validar CA-01 a CA-06, com renderização nas nove resoluções, estudo de referência em 1860 px, teclado, toque, imagem indisponível, leitor de tela, zoom nativo e comparação de desempenho do build real. Executar os comandos da SPEC e vincular resultados e comparativos nesta tarefa ou na revisão.

## Encerramento

O reteste passou no modo público e no prototype, incluindo o preload móvel. O parecer independente foi favorável e Elessandro / EPMDEVTECH aprovou o G5 do candidato integrado `ce799c5` em 15/12/2026. [REV-045 e handoff](../reviews/REV-045-hero-geometria-tatica.md#aceite-g5) · [Evidências de implementação](../docs/audits/hero-tactical-geometry/implementation-review/README.md)

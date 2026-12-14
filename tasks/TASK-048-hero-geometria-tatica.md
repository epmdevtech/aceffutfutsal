# TASK-048 — Implementar e validar a Hero com geometria tática

```yaml
id: TASK-048
title: Implementar e validar a Hero com geometria tática
status: in-progress
owner: EPMDEVTECH
spec: SPEC-044
profile: default
created: 2026-12-13
updated: 2026-12-13
```

G1, G2 e G3 aprovados. O recorte está no [DESIGN-040](../specs/DESIGN-040-hero-geometria-tatica.md) e na [SPEC-044](../specs/SPEC-044-hero-geometria-tatica.md). O baseline público de `cc59c03` e a prévia aprovada estão disponíveis na porta registrada 5219.

## Escopo

Aplicar composição angular somente na Hero da Home, adaptar os testes de enquadramento, contraste e interação e registrar as evidências. Preservar cabeçalho, faixa, acervo e as demais superfícies.

## Verificação

Validar CA-01 a CA-06, com renderização nas nove resoluções, estudo de referência em 1860 px, teclado, toque, imagem indisponível, leitor de tela, zoom nativo e comparação de desempenho do build real. Executar os comandos da SPEC e vincular resultados e comparativos nesta tarefa ou na revisão.

## Estado para G5

Implementação e G4 concluídos localmente. O reteste do build final passou no modo público e no prototype, incluindo o comportamento de preload móvel. A tarefa segue em andamento até a revisão G5. [REV-045](../reviews/REV-045-hero-geometria-tatica.md) · [Evidências de implementação](../docs/audits/hero-tactical-geometry/implementation-review/README.md)

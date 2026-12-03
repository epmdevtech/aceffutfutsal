# TASK-013 — Refatorar a seção Sobre a ACEFF

```yaml
id: TASK-013
status: done
spec: SPEC-010
owner: EPMDEVTECH
profile: default
created: 2026-11-25
```

- [x] Registrar G1, G2 e G3 com referência visual, textos e escopo definidos pelo responsável. [DISC-010](../specs/DISC-010-sobre-aceff.md) · [DESIGN-010](../specs/DESIGN-010-sobre-aceff.md) · [SPEC-010](../specs/SPEC-010-sobre-aceff.md)
- [x] Conferir os ativos de Sobre no acervo e definir validação via Playwright, tipagem e lint.
- [x] Implementar e validar a seção.
- [x] Registrar o aceite humano G5 da entrega integrada. [REV-012](../reviews/REV-012-sobre-aceff.md)

## Evidências

| Viewport | Captura |
| --- | --- |
| 1440 × 900 | [Desktop](/tmp/aceff-task013/sobre-1440x900.png) |
| 1024 × 768 | [Tablet horizontal](/tmp/aceff-task013/sobre-1024x768.png) |
| 768 × 1024 | [Tablet vertical](/tmp/aceff-task013/sobre-768x1024.png) |
| 390 × 844 | [Celular](/tmp/aceff-task013/sobre-390x844.png) |
| 320 × 568 | [Celular estreito](/tmp/aceff-task013/sobre-320x568.png) |

As cinco capturas da seção foram inspecionadas. As medidas, imagens selecionadas, overflow e verificação local de acessibilidade estão em [qa.json](/tmp/aceff-task013/qa.json). A comparação desktop está na [REV-012](../reviews/REV-012-sobre-aceff.md).

## Handoff — 2026-11-25 — TASK-013

```yaml
task: TASK-013
spec: SPEC-010
from: Codex
to: Elessandro / EPMDEVTECH
state: concluída
```

### Feito

- Refatoração local de `#sobre` com Barlow Condensed, os tokens do Hero, o painel dos idealizadores, os três pilares e as duas figuras legendadas.
- Reutilização dos ativos institucionais `idealizadores.webp`, `familia-aceffut.webp` e `treino-quadra.webp`, com as miniaturas existentes. O acervo e a auditoria de enquadramento identificam o primeiro como o retrato dos idealizadores com a taça.
- Build de produção, tipagem, lint e formatação pertinentes e checagem de carregamento, console e overflow no preview local pela porta 5219.
- Caso fotográfico do Playwright passou em nove larguras no build final.

- G5 aprovado por Elessandro / EPMDEVTECH para a entrega integrada em `b374c59`.

### Não feito / pendente

- Confirmar com a ACEFF as autorizações de publicação para esta composição, incluindo os registros com menores. A reutilização local se apoia nos mesmos ativos que já eram exibidos em Sobre.

### Decisões tomadas

| Decisão | Registro |
| --- | --- |
| Recorte local de cada foto, com preservação de rostos, grupo e troféu | DESIGN-010 / REV-012 |
| Ajuste de espaços do painel após a comparação do texto final com a referência | REV-012 |

### Risco e decisões abertas

- A presença no acervo demonstra a origem da foto. A autorização de publicação para esta composição continua aberta.

### Próximo passo

Obter as autorizações de uso antes de publicar as três fotos.

### Arquivos tocados

- `src/features/home/AboutSection.tsx` e `src/features/home/about.css`.
- `tests/e2e/photo-framing.spec.ts`, com a expectativa de enquadramento de Sobre ajustada à nova proporção.
- DISC-010, DESIGN-010, SPEC-010, TASK-013, REV-012, `PROJECT.md` e `knowledge/stack.md`.

## Atualização de 2026-12-03

Elessandro / EPMDEVTECH confirmou a autorização da Aceffut para uso público das três fotografias na composição de Sobre. [REV-012](../reviews/REV-012-sobre-aceff.md)

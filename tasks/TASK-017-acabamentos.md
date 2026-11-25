# TASK-017 — Quatro ajustes pontuais na ACEFF

```yaml
id: TASK-017
status: done
spec: SPEC-014
owner: EPMDEVTECH
profile: default
created: 2026-11-25
```

- [x] G1, G2 e G3 registrados a partir do brief aprovado.
- [x] Implementar e validar os quatro ajustes.
- [x] Registrar aceite humano G5 na [REV-016](../reviews/REV-016-acabamentos.md).

## Evidências

Navegação: [desktop](/tmp/aceff-task017/navegacao-1440.png) · [tablet](/tmp/aceff-task017/navegacao-768.png) · [celular](/tmp/aceff-task017/navegacao-320.png)

Rodapé e botão: [desktop](/tmp/aceff-task017/rodape-1440.png) · [tablet](/tmp/aceff-task017/rodape-768.png) · [celular](/tmp/aceff-task017/rodape-320.png) · [medições](/tmp/aceff-task017/qa.json)

## Handoff — 2026-11-25 — TASK-017

```yaml
task: TASK-017
spec: SPEC-014
from: Codex
to: Elessandro / EPMDEVTECH
state: concluída
```

### Feito

- Brasão recortado, ícones do navegador, remoção de Competições, atualização de créditos e retorno ao topo. Prévia pela porta 5219 e evidências na [REV-016](../reviews/REV-016-acabamentos.md).

- Aceite humano G5 registrado na REV-016.

### Decisões e riscos

- O recorte do JPEG é reprodutível por `scripts/generate-brand-icons.py`. Usos externos ao cabeçalho mantêm o ativo compartilhado existente.
- A rota dedicada saiu do catálogo. Notícias concentra as publicações e os filtros da galeria continuam disponíveis.
- O controle de retorno aparece depois de uma viewport usando IntersectionObserver.

### Próximo passo

Usar o commit local na próxima integração autorizada.

### Arquivos tocados

- Cabeçalho, rodapé e BackToTop em `src/components/layout/`, rotas e ponto de montagem em `src/app/`.
- HTML de entrada, gerador estático, ativo do brasão, ícones do navegador, scripts de imagens e testes Playwright pertinentes.
- DISC-014, DESIGN-014, SPEC-014, TASK-017, REV-016, `PROJECT.md`, inventário de imagens, guia de arquitetura e `knowledge/stack.md`.

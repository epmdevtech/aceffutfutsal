# TASK-034 — Destinos editoriais da Home

```yaml
id: TASK-034
owner: EPMDEVTECH
created: 2026-12-03
status: done
spec: SPEC-031
profile: default
```

Implementar o bloco editorial da [SPEC-031](../specs/SPEC-031-destinos-editoriais-da-home.md) conforme o [DESIGN-030](../specs/DESIGN-030-destinos-editoriais-da-home.md). Reutilizar a ordenação do catálogo de Notícias e o critério de disponibilidade de Conquistas no seletor compartilhado por React e SSG.

Verificar a renderização com catálogos vazios no Vitest e os destinos, a navegação e o layout nos dois builds no Playwright. Registrar as capturas e os resultados para revisão G5.

## Handoff — 2026-12-03 — TASK-034

```yaml
task: TASK-034
spec: SPEC-031
from: implementação
to: revisão independente
state: parcial
```

- **Feito.** Bloco editorial depois da faixa do Hero, com destaque e acesso à listagem de Notícias e a Conquistas conforme o catálogo elegível. G1–G3 registrados na SPEC e QA validado nos dois builds. [Prévia para revisão](http://127.0.0.3:5219/#home-editorial-title) · [REV-032](../reviews/REV-032-destinos-editoriais-da-home.md)
- **Pendente.** Revisão humana de design e código no G5.
- **Decisão.** Usar a primeira notícia na ordem do catálogo compartilhado. A data vem da publicação ou da atualização, conforme o registro. O modo `prototype` mostra o estado editorial da notícia em revisão.
- **Dependência.** A disponibilidade pública de Conquistas segue o estado dos registros da [SPEC-024](../specs/SPEC-024-acervo-esportivo.md).
- **Próximo passo.** Conferir as capturas e os fluxos de navegação e registrar o parecer G5 na REV-032.
- **Arquivos tocados.** `src/app/site-pages.tsx`, `src/features/home/HomePage.tsx`, testes de Home, artefatos SDD da TASK-034, `PROJECT.md` e `knowledge/stack.md`.

## Encerramento de 2026-12-03

Aceite dos destinos editoriais da Home e das condições de visibilidade nos dois builds locais. [Parecer G5](../reviews/REV-032-destinos-editoriais-da-home.md#aceite-de-2026-12-03).

# TASK-027 — Acervo esportivo por temporada

```yaml
id: TASK-027
owner: EPMDEVTECH
created: 2026-12-03
status: done
spec: SPEC-024
profile: default
```

Implementar o [DESIGN-023](../specs/DESIGN-023-acervo-esportivo.md) na prévia combinada. Aplicar uma seleção editorial compartilhada entre Vite e SSG a `/conquistas`, ao link contextual em Notícias e ao sitemap. Verificar a publicação e o acesso direto nos dois builds locais conforme a [SPEC-024](../specs/SPEC-024-acervo-esportivo.md).

## Suposições

> ⚠️ Suposição: o aceite sem indicação de ambiente segue a opção recomendada na proposta, a prévia local. Os registros iniciais ficam em revisão editorial.

## Handoff — 2026-12-03 — TASK-027

```yaml
task: TASK-027
spec: SPEC-024
from: implementação
to: revisão independente
state: parcial
```

- **Feito:** acervo com três resultados disponível na [prévia local](http://localhost:5219/conquistas), com acesso por Notícias. Vite e SSG aplicam a mesma seleção. Evidências na [REV-025](../reviews/REV-025-acervo-esportivo.md).
- **Pendente:** revisão G5 e aceite editorial por registro para o build público.
- **Decisão:** manter os três resultados em `review` para a apresentação local, com fontes visíveis e conteúdo em texto.
- **Risco:** o acervo é uma seleção inicial. Datas exatas, novos resultados e imagens dependem de apuração ou autorização adicional.
- **Próximo passo:** conferir a prévia e registrar o parecer na REV-025. A integração editorial é a próxima etapa do plano.
- **Arquivos tocados:** catálogo de resultados, página Conquistas, listagem de Notícias, roteamento, Vite, SSG, Playwright e artefatos SDD.

## Encerramento de 2026-12-03

Aceite do acervo esportivo por temporada na prévia e de sua exclusão do build público enquanto os registros estiverem em revisão. [Parecer G5](../reviews/REV-025-acervo-esportivo.md#aceite-de-2026-12-03).

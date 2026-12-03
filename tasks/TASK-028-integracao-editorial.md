# TASK-028 — Integração editorial do acervo esportivo

```yaml
id: TASK-028
owner: EPMDEVTECH
created: 2026-12-03
status: done
spec: SPEC-025
profile: default
```

Integrar as duas notas ao blog e vincular as três conquistas, conforme o [DESIGN-024](../specs/DESIGN-024-integracao-editorial.md). Usar a seleção editorial também no SSG, validar os vínculos no fluxo de conteúdo e executar o QA da [SPEC-025](../specs/SPEC-025-integracao-editorial.md) nos dois builds locais.

## Handoff — 2026-12-03 — TASK-028

```yaml
task: TASK-028
spec: SPEC-025
from: implementação
to: revisão independente
state: parcial
```

- **Feito:** duas notas em revisão com links de ida e volta nos três resultados. Evidências na [REV-026](../reviews/REV-026-integracao-editorial.md).
- **Pendente:** revisão G5 e aceite editorial de publicação das notas e dos resultados.
- **Decisão:** usar o catálogo e o brasão da Aceffut. O estado `review` disponibiliza as notas na prévia combinada, com data de publicação reservada ao aceite editorial.
- **Risco:** a publicação de uma nota depende da autorização de todos os resultados que ela cita.
- **Próximo passo:** conferir a [prévia de Notícias](http://localhost:5219/noticias) e registrar o parecer na REV-026. A pauta seguinte do plano é a apuração de trajetórias esportivas.
- **Arquivos tocados:** notas Markdown, frontmatter, seleção editorial, acervo, blog, Vite, SSG, testes e artefatos SDD.

## Encerramento de 2026-12-03

Aceite da integração editorial na prévia e da exclusão dos artigos em revisão no build público. [Parecer G5](../reviews/REV-026-integracao-editorial.md#aceite-de-2026-12-03).

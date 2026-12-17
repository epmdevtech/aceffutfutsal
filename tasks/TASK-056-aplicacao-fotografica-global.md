# TASK-056 — Aplicar o sistema fotográfico às rotas elegíveis

```yaml
id: TASK-056
spec: SPEC-051
status: done
owner: EPMDEVTECH
profile: default
created: 2026-12-17
depends_on: [TASK-055]
```

## Objetivo e escopo

Aplicar o recorte validado no piloto às fotografias editoriais de Home, Sobre, Formação, Equipe e Notícias. Preservar fontes de dados, proporções, enquadramentos e exceções registradas. [SPEC-051](../specs/SPEC-051-sistema-fotografico.md)

## Plano de execução e verificação

1. Reusar o `PhotoFrame` ou sua classe em containers existentes. Conservar a linha do tempo, os catálogos e as regras de publicação.
2. Medir CA-01 e CA-05 em builds público e de prévia, com matrix de estilos, smoke e capturas comparáveis.
3. Consolidar CA-06 com builds, testes, Impeccable, performance e guia de manutenção no review integrado.

## Handoff — 2026-12-17 — TASK-056

- **Estado.** Aplicação global concluída com aceite G5 em 17/12/2026. [REV-052](../reviews/REV-052-sistema-fotografico.md#aceite-g5)
- **Feito.** Recorte de 8 px nas superfícies fotográficas elegíveis. QA em builds público e de prévia, incluindo a preservação da Hero, de marcas, de focos editoriais e da linha do tempo.
- **Evidências e ressalvas.** Comparativos, acessibilidade, Impeccable, desempenho local e retestes estão na [REV-052](../reviews/REV-052-sistema-fotografico.md).
- **Continuidade.** Referenciar o aceite integrado na preparação da release que incluir o sistema fotográfico.
- **Áreas tocadas.** Home, Sobre, Formação, Equipe, Notícias, testes, auditoria e guia de manutenção.

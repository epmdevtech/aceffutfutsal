# TASK-050 — Expandir o Scroll Reveal nas rotas da Aceffut

```yaml
id: TASK-050
title: Expandir o Scroll Reveal nas rotas da Aceffut
status: done
owner: EPMDEVTECH
spec: SPEC-046
profile: default
created: 2026-12-14
updated: 2026-12-14
```

## Objetivo e escopo

Aplicar as entradas aprovadas às seções restantes da Home, às rotas internas e às páginas condicionais da prévia. Usar o controlador do piloto, aplicar as marcações equivalentes no React e no HTML inicial, manter o foco e os controles disponíveis e validar o candidato no container local. [SPEC-046](../specs/SPEC-046-expansao-scroll-reveal.md) · [DESIGN-042](../specs/DESIGN-042-expansao-scroll-reveal.md)

## Definition of Ready

- [x] SPEC-046 aprovada e vinculada à tarefa, com CA-01 a CA-07 verificáveis.
- [x] Discovery, design, adendo visual e critérios WCAG 2.2 AA registrados. Arquitetura da ADR-0004 aplicável.
- [x] Playwright, build-base e porta estrita 5219 disponíveis.
- [x] Parecer técnico independente favorável ao piloto registrado na [REV-046](../reviews/REV-046-piloto-scroll-reveal.md).
- [x] Aceite humano de design e qualidade do G5 do piloto em 2026-12-14.

## Passos e evidências

| Critérios | Verificação |
| --- | --- |
| CA-01 e CA-02 | Entradas disparadas nas oito rotas públicas em 390 × 844 e 1440 × 900. Catálogo condicional, 404 e diretivas de indexação conferidos. [Público](../docs/audits/scroll-reveal/expansion-review/rotas-publico.json) · [Prévia](../docs/audits/scroll-reveal/expansion-review/rotas-prototype.json) |
| CA-03 a CA-05 | HTML inicial, movimento reduzido, conteúdo sem JavaScript, foco, filtros, âncoras, zoom de 200% e restauração pelo BFCache real registrados. [Acessibilidade e interação](../docs/audits/scroll-reveal/expansion-review/README.md#acessibilidade-e-interação) |
| CA-06 | Comparação pareada com o piloto e reteste no build aprovado no G5. [Desempenho](../docs/audits/scroll-reveal/expansion-review/README.md#desempenho-do-build-corrigido) |
| CA-07 | Verificações estáticas, Vitest e regressões dos dois builds corrigidos passaram. O container na porta 5219 serve o artefato validado em modo somente leitura. A sonda repetiu os dois tamanhos e a comparação dos hashes do JS e do CSS. [Regressão](../docs/audits/scroll-reveal/expansion-review/g5/reteste.json) · [Container](../docs/audits/scroll-reveal/expansion-review/g5/container.json) · [Rotas no container](../docs/audits/scroll-reveal/expansion-review/g5/rotas-container.json) |

## Handoff — 2026-12-14 — TASK-050

```yaml
task: TASK-050
spec: SPEC-046
from: Implementação e QA
to: Revisão independente e Elessandro / EPMDEVTECH
state: concluída
```

- **Feito.** Alvos implementados, achados corrigidos, parecer independente favorável, candidato conferido no container e aceite humano de design e qualidade registrado. [REV-047](../reviews/REV-047-expansao-scroll-reveal.md) · [Container](../docs/audits/scroll-reveal/expansion-review/g5/container.json)
- **Decisões.** Encerrar os alvos de coleções antes de aplicar filtros. Manter a capa de Notícias com suas dimensões previstas durante o carregamento. [DESIGN-042](../specs/DESIGN-042-expansao-scroll-reveal.md)
- **Riscos.** Alvos de rotas curtas preservam o estado imediato quando cabem na primeira dobra. O candidato anterior está preservado como `aceffutfutsal-acervo-previa-antes-g5-expansao`.
- **Arquivos.** Controlador e estilos, componentes editoriais, gerador de páginas, regressões, documentação e [auditoria da expansão](../docs/audits/scroll-reveal/expansion-review/).

# TASK-049 — Implementar e validar o piloto de Scroll Reveal

```yaml
id: TASK-049
title: Implementar e validar o piloto de Scroll Reveal
status: done
owner: EPMDEVTECH
spec: SPEC-045
profile: default
created: 2026-12-14
updated: 2026-12-14
```

Implementar o controlador nativo compartilhado e os efeitos aprovados na Home. Proteger o retorno ao topo e o mapa de Matrículas quando a API de interseção falha. A expansão das animações e a publicação ficam fora desta tarefa.

## Definition of Ready

- [x] [SPEC-045](../specs/SPEC-045-piloto-scroll-reveal.md) aprovada com CA-01 a CA-08 verificáveis.
- [x] [DISC-041](../specs/DISC-041-scroll-reveal.md) e [DESIGN-041](../specs/DESIGN-041-scroll-reveal.md) aprovados. WCAG 2.2 AA e estados do piloto documentados.
- [x] [ADR-0004](../adr/0004-sistema-de-movimento.md) aceita. Build-base, dependências locais e porta estrita 5219 disponíveis.
- [x] Escopo restrito ao piloto, com Playwright, testes unitários, inspeção visual e medições de referência.

## Verificação

| Critérios | Evidência prevista |
| --- | --- |
| CA-01 e CA-02 | HTML sem JavaScript, proteção da primeira dobra, CTAs e capturas comparadas com o G2 |
| CA-03 a CA-05 | Casos de interseção, histórico, focos e fragmentos, movimento reduzido e recuperação de falhas |
| CA-06 | Matriz de larguras, zoom, regressão dos controles, rotas e isolamento editorial nos dois modos |
| CA-07 | Comparação pareada de carga, medição de scroll e retenção após navegação |
| CA-08 | Checagens estáticas, builds, Vitest, Playwright e guia de integração |

## Handoff — 2026-12-14 — TASK-049

```yaml
task: TASK-049
spec: SPEC-045
from: Implementação
to: Elessandro / EPMDEVTECH
state: concluída
```

- **Feito.** G3, implementação e G4. O candidato corrigido passou no reteste dos achados em ambos os builds e recebeu parecer independente favorável. [QA do piloto e reteste](../docs/audits/scroll-reveal/implementation-review/README.md)
- **Aceite.** G5 aprovado por Elessandro / EPMDEVTECH na [REV-046](../reviews/REV-046-piloto-scroll-reveal.md).
- **Decisões.** Concluir alvos por foco e fragmento; manter a preparação exclusiva de alvos abaixo da dobra; usar medição direta do mapa quando a interseção não estiver disponível. [SPEC-045](../specs/SPEC-045-piloto-scroll-reveal.md)
- **Riscos.** Notícias continua acima da referência móvel de LCP nos dois builds. O perfil Chromium restaurou a posição pelo histórico com recarga do documento. [Resultados](../reviews/REV-046-piloto-scroll-reveal.md)
- **Próximo passo.** Executar a [TASK-050](TASK-050-expansao-scroll-reveal.md).
- **Arquivos.** Rotas, controlador, CSS, Hero, apresentação e polos da Home, retorno ao topo, mapa de Matrículas, Playwright e documentação de QA.

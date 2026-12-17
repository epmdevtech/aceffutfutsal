# TASK-055 — Pilotar o sistema fotográfico na galeria

```yaml
id: TASK-055
spec: SPEC-051
status: done
owner: EPMDEVTECH
profile: default
created: 2026-12-17
```

## Objetivo e escopo

Implementar o recorte fotográfico reutilizável e verificar a galeria completa, filtros, zoom, Tilt, integração com Scroll Reveal, acesso estático aos originais e ampliação. A aplicação às outras rotas segue em TASK própria após a validação do piloto. [SPEC-051](../specs/SPEC-051-sistema-fotografico.md)

## Execução e plano de verificação

1. Evoluir o componente existente e os estilos compartilhados no build estático.
2. Adaptar as asserções existentes e acrescentar testes de fallback, interação e responsividade exigidos pela SPEC.
3. Verificar o candidato público e de prévia, com comparação entre os nove tamanhos de G2 e cenários isolados de 1, 6, 12, 30 e 50 fotos.
4. Registrar cobertura de CA-02, CA-03 e CA-04 e entregar o candidato à revisão G5 integrada.

| Critérios | Verificação |
| --- | --- |
| CA-02 | Playwright sobre posição, dimensões, proporção, gap, ordem e overflow. Capturas comparáveis à baseline. |
| CA-03, CA-04 | Playwright e Chromium em HTML inicial, navegação, fallback do modal e observador, foco, scroll, filtros, toque, movimento reduzido e hover. Medições do custo do Tilt. |

## Handoff — 2026-12-17 — TASK-055

- **Estado.** Piloto concluído com aceite G5 do candidato integrado em 17/12/2026. [REV-052](../reviews/REV-052-sistema-fotografico.md#aceite-g5)
- **Feito.** Masonry responsivo, recorte compartilhado, revelação, Tilt, links estáticos, filtros e lightbox. A variante de 432 px atende a coluna única sem pedir a miniatura maior para as larguras móveis medidas.
- **Evidências.** Matriz de nove larguras, cinco volumes sintéticos, Playwright e medições em Chromium. [REV-052](../reviews/REV-052-sistema-fotografico.md)
- **Continuidade.** Usar o mesmo catálogo e recorte ao manter a galeria. [Guia de manutenção](../docs/audits/photography/README.md#manutenção)
- **Áreas tocadas.** Galeria, PhotoFrame, estilos fotográficos, filtro de assets do build, Scroll Reveal e testes de navegação e layout.

# DISC-006 — Enquadramento fotográfico responsivo

```yaml
id: DISC-006
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
related: [DESIGN-006, SPEC-006, TASK-009]
```

Visitantes precisam reconhecer equipes, atletas em ação e conquistas sem perder rostos, integrantes ou elementos esportivos ao mudar de tela. Alguns espaços recortam a fotografia pela geometria do container. Em outros, o texto ou a legenda cobrem parte da área útil. O hero também possui uma derivada que já perde conteúdo antes de o CSS aplicar seu próprio recorte.

A auditoria parte do commit `93aaf1b` na `develop`. Abrange a home, a galeria editorial, a galeria completa da prévia, a listagem de notícias, a notícia publicada e a página de campeonatos. Fontes, derivados e usos repetidos da mesma foto são mapeados no relatório. As autorizações do acervo para a galeria pública seguem sob a SPEC-005. [Auditoria](../docs/audits/IMAGE_FRAMING_AUDIT.md)

O sucesso exige preservar as regiões relevantes disponíveis no arquivo em nove viewports e registrar os limites que já existem no original. As correções ficam concentradas na apresentação das fotos e em derivados existentes ou justificados.

**G1** · Aprovado por Elessandro / EPMDEVTECH em 2026-11-24.

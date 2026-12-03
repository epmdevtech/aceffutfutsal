# SPEC-028 — Contato de patrocínio

```yaml
id: SPEC-028
owner: EPMDEVTECH
created: 2026-12-03
status: verified
discovery: DISC-027
design: DESIGN-027
adrs: [ADR-0002]
tasks: [TASK-031]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Aplicar o [DESIGN-027](DESIGN-027-contato-de-patrocinio.md) ao primeiro contato descrito no [DISC-027](DISC-027-contato-de-patrocinio.md). O aceite de 2026-12-03 cobre a prévia local `prototype`. O destino do CA-01 da [SPEC-004](SPEC-004-vitrine-de-apoiadores.md) muda no ambiente aprovado.

| ID | Critério de aceite |
| --- | --- |
| CA-PAT-01 | A prévia entrega o bloco de patrocínio em `/apoiadores`, abaixo das marcas. Os textos distinguem o assunto da conversa e orientam a primeira mensagem. O link abre o perfil institucional em nova aba com proteção de contexto. |
| CA-PAT-02 | Vite e SSG usam a mesma seleção de conteúdo. O build público entrega a captação vigente da vitrine. |
| CA-PAT-03 | O botão é alcançável por teclado e está presente no HTML da prévia. O alvo mede ao menos 44 px, o foco é visível e o contraste atende AA. A página é legível de 320 a 1920 px sem rolagem horizontal. |
| CA-PAT-04 | O Playwright cobre o destino, a abertura protegida, a presença no HTML e os dois builds. Capturas em tela móvel e desktop registram a composição para G5. |

## Verificação de 2026-12-03

Aceite da orientação de patrocínio na prévia e da captação vigente no build público. [Parecer G5](../reviews/REV-029-contato-de-patrocinio.md#aceite-de-2026-12-03).

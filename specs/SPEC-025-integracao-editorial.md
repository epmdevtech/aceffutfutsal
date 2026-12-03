# SPEC-025 — Integração editorial do acervo esportivo

```yaml
id: SPEC-025
owner: EPMDEVTECH
created: 2026-12-03
status: verified
discovery: DISC-024
design: DESIGN-024
adrs: [ADR-0002]
tasks: [TASK-028]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Aplicar o [DESIGN-024](DESIGN-024-integracao-editorial.md) ao blog e aos três resultados da [SPEC-024](SPEC-024-acervo-esportivo.md). O aceite cobre as duas notas em revisão na prévia `prototype`.

| ID | Critério de aceite |
| --- | --- |
| CA-EDI-01 | React e SSG entregam as duas notas elegíveis na listagem e nas URLs de detalhe da prévia. Cada nota indica a fonte e exibe seu estado editorial. |
| CA-EDI-02 | Os três resultados levam à nota correspondente. Os links de retorno levam ao registro exato, com fragmentos estáveis. O fluxo completo funciona com JavaScript desativado, foco visível e contraste AA. |
| CA-EDI-03 | `draft` é de uso interno, e `review` entra na prévia combinada. A nota vinculada entra no build público quando ela e seus resultados citados estão aprovados para publicação. Notas em revisão ficam fora de HTML, JavaScript e sitemap públicos, e suas URLs retornam 404. |
| CA-EDI-04 | A validação sinaliza IDs duplicados ou desconhecidos em cada artigo. Artigos sem vínculos seguem o fluxo editorial atual. A matriz Playwright verifica os links nas duas direções, o acesso direto e o isolamento editorial nos dois builds. |

## Verificação de 2026-12-03

Aceite da integração editorial na prévia e da exclusão dos artigos em revisão no build público. [Parecer G5](../reviews/REV-026-integracao-editorial.md#aceite-de-2026-12-03).

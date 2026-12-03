# SPEC-006 — Auditoria e correção de enquadramento fotográfico

```yaml
id: SPEC-006
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
discovery: DISC-006
design: DESIGN-006
adrs: [ADR-0002]
related: [TASK-009]
```

Restringir as alterações aos componentes e ativos fotográficos identificados no diagnóstico. A configuração fotográfica reutiliza a arquitetura e o inventário existentes. Manter os contratos de publicação da galeria, a seleção editorial, a navegação, o mural de apoiadores, as rotas, o SEO e a infraestrutura.

| ID | Critério verificável |
| --- | --- |
| CA-01 | Inventário identifica a foto, orientação, dimensões, derivados, regiões de interesse, usos, autorização e causa do defeito. Diferenciar conteúdo perdido no original, na derivada, pelo CSS ou por sobreposição. |
| CA-02 | Rostos e cabeças presentes nos originais, equipes, bola e premiações permanecem visíveis com margens adequadas nos usos corrigidos. Enquadramento controlado por foto e contexto, com ajuste responsivo ou proporção integral segundo o DESIGN-006. |
| CA-03 | Hero, Sobre, Metodologia, Competições, galeria e notícias preservam hierarquia, texto, links, contraste e funções. O lightbox usa a foto integral e mantém foco, Escape e navegação por teclado. |
| CA-04 | Capturas comparáveis antes e depois em 320×568, 375×667, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 e 1920×1080. Inspeção visual individual no mobile, tablet e desktop com status por foto e contexto. |
| CA-05 | Ativos existentes e dimensões válidas. Sem distorção, imagens quebradas ou overflow. Preservar prioridade da imagem crítica, variantes responsivas e versões ampliadas sob demanda. Comparar rede, estabilidade e indicadores de desempenho no mesmo ambiente. Registrar limitações das medições. |
| CA-06 | Lint, formatação, tipagem, conteúdo, Vitest, Playwright e build passam. Validar estilos computados, SSG, navegação, controles, console e mídia. Original, autorização e integridade de outras seções são preservados. |

**G3** · Aprovado por Elessandro / EPMDEVTECH em 2026-11-24.

Correções e inspeção visual registradas na [auditoria](../docs/audits/IMAGE_FRAMING_AUDIT.md). O parecer humano G5 permanece pendente. [REV-008](../reviews/REV-008-enquadramento-fotografico.md)

## Verificação de 2026-12-03

Aceite dos enquadramentos da entrega local que permanecem no recorte apresentado. [Parecer G5](../reviews/REV-008-enquadramento-fotografico.md#aceite-de-2026-12-03).

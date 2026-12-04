# SPEC-034 — CTAs e navegação

```yaml
id: SPEC-034
owner: EPMDEVTECH
created: 2026-12-04
status: verified
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-031
design: DESIGN-031
tasks: [TASK-037]
```

Aplicar o design aprovado na T02. A aprovação em conversa de 04/12 cobre o Instagram institucional como primeiro contato público para patrocínio e os ajustes de Notícias e do FAQ. Esta SPEC amplia o recorte de patrocínio da [SPEC-028](SPEC-028-contato-de-patrocinio.md) para o build público. O Instagram continua disponível em Matrículas com orientação própria para famílias.

| Critério | Resultado verificável |
| --- | --- |
| CA-CTA-01 | Em `/apoiadores`, a ação comercial abre o perfil institucional em nova aba com aviso e isolamento, no build público e na prévia. A ação está no HTML pré-renderizado, funciona por teclado e permanece no contexto de patrocínio. |
| CA-CTA-02 | O título do card abre o artigo e “Notícias” na trilha retorna à listagem. Cada parte entrega um link para seu destino correspondente. |
| CA-CTA-03 | “Ver opções de contato” no FAQ de Matrículas leva à seção `#matricula`. A consulta por categoria e o retorno a Formação mantêm a intenção e o destino. |
| CA-CTA-04 | Os links internos verificados chegam a páginas e âncoras existentes. Hero, Home, header, footer e o retorno de categorias seguem o desenho vigente. |

## Verificação de 2026-12-04

Aceite G5 registrado para design e código. [Parecer](../reviews/REV-035-ctas-navegacao.md#parecer-g5)

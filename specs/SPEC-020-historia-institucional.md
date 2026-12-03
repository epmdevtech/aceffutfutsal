# SPEC-020 — História institucional da Aceffut

```yaml
id: SPEC-020
owner: EPMDEVTECH
created: 2026-12-02
status: verified
approved_at: 2026-12-02
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-019
design: DESIGN-019
adrs: [ADR-0002]
tasks: [TASK-023]
```

Aplicar o [DESIGN-019](DESIGN-019-historia-institucional.md) a `/sobre`, com React, Vite e SSG conforme ADR-0002. A aprovação desta entrega cobre os três marcos na prévia local. O build público usa somente registros com aceite editorial de publicação.

| Critério | Verificação |
| --- | --- |
| CA-HIS-01 | A prévia de `/sobre` apresenta os três marcos em ordem cronológica, com as datas na precisão da fonte, links específicos e aviso editorial. |
| CA-HIS-02 | O build público e a interface pública exibem somente registros liberados para publicação e omitem a seção quando o conjunto elegível tem menos de dois marcos. Os dados pendentes ficam fora do HTML e do JavaScript público. |
| CA-HIS-03 | A rota, o H1 e a hierarquia de títulos atuais de Sobre seguem consistentes com o layout. Os novos links são reconhecíveis, navegáveis por teclado e têm foco visível. |
| CA-HIS-04 | HTML estático, versão com JavaScript, screenshots e verificação de overflow em celular, tablet e desktop confirmam o conteúdo de cada modo. |

Aceite registrado na conversa para a prévia local em 2026-12-02.

## Aceite editorial para o build público

Em 2026-12-02, Elessandro / EPMDEVTECH autorizou incluir os três marcos da TASK-023 no build público. O catálogo marca esses registros como `published`. Em ambos os modos, o HTML e a interface passam a exibir os três marcos com as mesmas fontes e datas. O aviso de CA-HIS-01 aplica-se quando a prévia inclui pelo menos um marco em revisão.

## Verificação de 2026-12-03

Aceite da implementação da história institucional com os três marcos que já tinham liberação editorial para o build público. [Parecer G5](../reviews/REV-021-historia-institucional.md#aceite-de-2026-12-03).

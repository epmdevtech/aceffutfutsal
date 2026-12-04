# SPEC-038 — Refinamento da jornada de Matrículas

```yaml
id: SPEC-038
owner: EPMDEVTECH
created: 2026-12-04
status: verified
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-035
design: DESIGN-035
adrs: [ADR-0002]
tasks: [TASK-041]
```

Aplicar o [DESIGN-035](DESIGN-035-refinamento-matriculas.md) nos builds público e `prototype`. A especificação atualiza a composição e o texto da [SPEC-023](SPEC-023-jornada-matriculas.md), reutiliza o canal e a cópia da [SPEC-012](SPEC-012-matricula.md) e preserva os polos, a cartografia e a seleção da [SPEC-013](SPEC-013-localizacao.md).

No FAQ de Matrículas, a orientação sobre como usar o Instagram e a ação principal reunida no painel substituem o CTA de rodapé de CA-CTA-03 da [SPEC-034](SPEC-034-ctas-navegacao.md). O retorno a Formação continua disponível.

| Critério | Resultado verificável |
| --- | --- |
| CA-01 | `/matriculas` funciona por acesso direto. Formação encaminha o ID. O navegador reconhece exatamente um valor de `categoria` presente no catálogo, como `sub-11`, e mantém o contexto após recarga. Valor vazio, inválido ou repetido apresenta a mensagem genérica. O HTML estático mantém o atendimento e o link para Formação. |
| CA-02 | A mensagem usa a categoria válida e pede apenas a idade para a consulta inicial. O botão copia exatamente o texto exibido, anuncia sucesso e oferece seleção manual em falha. Há um link principal para o Instagram oficial, em nova aba protegida. |
| CA-03 | Matrículas exibe os endereços aprovados de Jardim Panorama e Colégio Vicentino Incomar. Os dois têm rota direta com o endereço e identificador cadastrados. A seleção, a cópia do endereço e o mapa existente continuam operáveis. |
| CA-04 | O FAQ informa os dois polos e a faixa de 5 a 17 anos, com seis categorias do Sub-07 ao Sub-17. A resposta de matrícula orienta o uso do Instagram. Horários, valores, vagas e aula experimental são consultados com a Aceffut. Os controles funcionam por teclado. |
| CA-05 | A Home termina com os dois polos extraídos do catálogo e o CTA contextual de Matrículas. O mapa completo participa apenas da rota temática. O CTA está no HTML inicial e as seções anteriores conservam seu conteúdo. |
| CA-06 | Os testes relacionados conferem os dois modos, foco, cópia, links, FAQ, polos, 320 a 1920 px e a chegada sem JavaScript. |

O catálogo atual, a porta estrita 5219 e os recursos do build são suficientes. Horários, mensalidades, vagas e agenda de aulas experimentais dependem da coordenação. O fluxo permanece estático, com um modelo copiável e sem coleta pelo site.

O G5 foi aprovado em 2026-12-04 para o commit `7f19ad2`. [Evidências e parecer](../reviews/REV-039-refinamento-matriculas.md#parecer-g5)

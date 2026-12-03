# TASK-023 — História institucional da Aceffut

```yaml
id: TASK-023
owner: EPMDEVTECH
created: 2026-12-02
status: done
spec: SPEC-020
profile: default
```

Aplicar a seleção ao catálogo compartilhado por Vite e SSG. Reusar o componente e os estilos de Sobre, gerar os builds público e `prototype`, comparar os artefatos e validar ambos no Chromium. A apresentação permanece no endereço local registrado `http://localhost:5219/`.

Rastreabilidade: [SPEC-020](../specs/SPEC-020-historia-institucional.md) e [DESIGN-019](../specs/DESIGN-019-historia-institucional.md).

Aceite registrado na conversa para a prévia local em 2026-12-02.

## Handoff — 2026-12-02 — TASK-023

```yaml
task: TASK-023
spec: SPEC-020
from: implementação
to: revisão independente
state: parcial
```

- **Feito:** cronologia em `/sobre#historia`, catálogo comum ao Vite e SSG, validação estática e QA em celular, tablet e desktop. [REV-021](../reviews/REV-021-historia-institucional.md)
- **Pendente:** revisão G5 e eventual liberação editorial dos marcos para o build público.
- **Decisão:** os três vínculos documentais foram aceitos para a prévia local. Constituição formal e início das atividades esportivas são assuntos distintos.
- **Risco:** inclusão editorial futura exige confirmar quais marcos podem ser publicados e a precisão das datas.
- **Próximo passo:** revisar a cronologia no localhost e registrar o parecer no SDD.
- **Arquivos tocados:** catálogo, composição de Sobre, estilos, configuração dos dois builds, teste Playwright e artefatos SDD.

## Handoff — 2026-12-02 — aceite editorial

- **Estado:** liberação editorial aplicada ao build público local. G5 aguarda revisão.
- **Feito:** aceite dos três marcos registrado no catálogo. Teste de cronologia atualizado para conferir ambos os modos.
- **Decisão:** os três marcos da SPEC-020 foram liberados para o build público. As datas, fontes e redação da cronologia aprovada regem a exibição.
- **Próximo passo:** revisar a entrega na REV-021 e seguir para Pilares institucionais conforme o plano incremental.
- **Arquivos tocados:** catálogo de marcos, teste Playwright e documentação SDD.

## Encerramento de 2026-12-03

Aceite da implementação da história institucional com os três marcos que já tinham liberação editorial para o build público. [Parecer G5](../reviews/REV-021-historia-institucional.md#aceite-de-2026-12-03).

# TASK-026 — Jornada de Matrículas

```yaml
id: TASK-026
owner: EPMDEVTECH
created: 2026-12-02
status: done
spec: SPEC-023
profile: default
```

Atualizar o painel de interesse em matrícula, seus estilos e os testes pertinentes conforme o [DESIGN-022](../specs/DESIGN-022-jornada-matriculas.md). Usar o catálogo, a navegação, as regiões de status e o encaminhamento ao Instagram que já atendem a página. Validar os critérios da [SPEC-023](../specs/SPEC-023-jornada-matriculas.md) com Playwright e QA visual na prévia e no build público locais.

## Handoff — 2026-12-02 — TASK-026

```yaml
task: TASK-026
spec: SPEC-023
from: implementação
to: revisão independente
state: parcial
```

- **Feito:** links de categorias e instruções de contato e cópia disponíveis nos dois builds locais. Evidências na [REV-024](../reviews/REV-024-jornada-matriculas.md).
- **Pendente:** revisão G5 de design e código.
- **Decisão:** visitas diretas e IDs desconhecidos usam o modelo genérico. Com um ID válido, a indicação do catálogo é incluída na mensagem copiável.
- **Risco:** a coordenação ainda precisa confirmar as condições de matrícula durante o atendimento.
- **Próximo passo:** conferir [Matrículas na prévia](http://localhost:5219/matriculas) e registrar o parecer na REV-024. O plano incremental passa então ao acervo esportivo por temporada.
- **Arquivos tocados:** painel e estilos da matrícula, três arquivos Playwright e artefatos SDD.

Em 2026-12-03, os dois contêineres foram reativados e a revalidação passou com 40 casos Playwright em cada build. O resultado está na REV-024. O parecer G5 segue pendente e a proposta do acervo foi preparada para aprovação de G1–G3.

## Encerramento de 2026-12-03

Aceite da jornada de Matrículas no recorte local apresentado. [Parecer G5](../reviews/REV-024-jornada-matriculas.md#aceite-de-2026-12-03).

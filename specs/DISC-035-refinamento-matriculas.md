# DISC-035 — Refinamento da jornada de Matrículas

```yaml
id: DISC-035
owner: EPMDEVTECH
created: 2026-12-04
status: approved
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
```

Os responsáveis chegam pela Home, pelo menu, pela URL direta ou pela consulta de vagas em Formação. A página deve permitir consultar turma e aula experimental em poucos passos, com a categoria já indicada quando veio de Formação.

| Ponto da jornada | Diagnóstico |
| --- | --- |
| Entrada e categoria | O link de Formação já usa `/matriculas?categoria=<id>`. A página resolve o primeiro valor pelo catálogo e o repete na mensagem. Um identificador desconhecido já usa a visita genérica. Valores repetidos ainda dependem da ordem dos parâmetros. [SPEC-023](SPEC-023-jornada-matriculas.md) |
| Contato e cópia | O painel e o guia de três passos repetem instruções. O FAQ oferece outro retorno ao contato. A ação autorizada é a mensagem direta a `@aceffutfutsal`. A cópia e a seleção manual já funcionam. O guia solicita o nome, dispensável para a primeira consulta de turma. [SPEC-012](SPEC-012-matricula.md) |
| Polos | Os dois endereços têm QA e aceite registrados. Só o polo selecionado mostra o atalho de rota. O Incomar publica o mesmo número da Rua Rui Barbosa. [REV-015](../reviews/REV-015-localizacao.md) · [Portal do Colégio Incomar](https://colegioincomar.com.br/) |
| FAQ | O texto sobre endereço só informa o polo principal. A resposta sobre idade deixa de usar a faixa confirmada de 5 a 17 anos e as seis categorias de formação, do Sub-07 ao Sub-17. Horários, valores, vagas, uniforme e disponibilidade de aula experimental dependem de confirmação no atendimento. [REV-011](../reviews/REV-011-hero-navegacao.md) · [DISC-022](DISC-022-jornada-matriculas.md) |
| Home | A matrícula está acessível no Hero e na navegação. O final da Home, depois de Apoiadores, pode apresentar os dois polos e encaminhar para Matrículas. [T06](SPEC-037-noticias-galeria-apoiadores-home.md) |

O refinamento concentra a primeira conversa no mesmo painel da mensagem, oferece rota direta aos dois endereços e usa os fatos já confirmados no FAQ e no resumo da Home.

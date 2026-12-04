# DESIGN-035 — Refinamento da jornada de Matrículas

```yaml
id: DESIGN-035
owner: EPMDEVTECH
created: 2026-12-04
status: approved
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-035
level: AA
```

- O painel inicial tem duas áreas. A introdução em bordô apresenta Matrículas, a consulta de turma e o link para Formação. Com categoria válida, mostra seu nome e faixa etária junto de “Ver outras categorias”. Na chegada genérica, o link usa “Consultar categorias”.
- Na área clara, reunir o modelo, a instrução breve para preencher a idade, “Copiar mensagem” como ação secundária e “Fale com a Aceffut pelo Instagram” como única ação principal de contato. Mostrar as ações juntas e retirar o guia numerado. O status da cópia permanece junto à mensagem.
- Polos ficam depois do painel. Os dois endereços têm acesso imediato a “Traçar rota”, inclusive quando a família visita com JavaScript desativado. A cópia do endereço continua no polo selecionado. O mapa permanece na mesma seção, com seleção sincronizada e uma orientação compartilhada para confirmar polo e horário.
- O FAQ mantém a primeira resposta aberta e uma resposta por vez. Usar controles nativos de expansão para permitir leitura por teclado e no HTML inicial. Informar o canal oficial, a faixa confirmada, os dois polos e a forma de consultar dados que variam por turma. Retirar a chamada de contato repetida ao final.
- Depois de Apoiadores, a Home apresenta “Polos de treinamento em Toledo” com os dois nomes e endereços resumidos. “Saiba como se matricular” é o CTA de encerramento e leva à página. A Home usa o mesmo catálogo de localização e mantém o mapa em Matrículas.
- Em telas estreitas, a introdução, a mensagem e as ações seguem a ordem de leitura, em uma coluna. Polos e FAQ mantêm área de toque de 44 px, foco visível, contraste AA e hierarquia de títulos.

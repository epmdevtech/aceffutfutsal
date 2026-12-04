# DISC-037 — Navegação global e consistência editorial

```yaml
id: DISC-037
owner: EPMDEVTECH
created: 2026-12-04
status: approved
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
```

Revisão da T01 da [auditoria](../.sdd/ux-refinement-v2/AUDITORIA.md#t01--redundâncias-e-arquitetura-de-informação--2026-12-04) diante do estado atual dos builds. A T02 tratou os links de Notícias, a T07 atualizou Matrículas e a T08 consolidou o contato de patrocínio.

| Área | Evidência no checkout | Ajuste proposto |
| --- | --- | --- |
| Header | A navegação usa “A Aceffut” para Sobre. A rota de Conquistas usa o catálogo elegível, mas fica fora do menu mesmo quando carregada na prévia. O estado ativo de Notícias em uma matéria é visual. | Usar “Sobre”, ligar Conquistas à elegibilidade da rota e identificar Notícias como seção atual nas matérias. Preservar a marca, “Início”, Matrículas e o painel móvel. [SPEC-019](SPEC-019-navegacao-por-paginas.md) |
| Footer | A marca e o copyright repetem a localização. O bloco “Transparência” exibe o aviso comercial em todos os builds e repete o convite à aula experimental. O endereço principal está duplicado no código do rodapé. | Manter as colunas existentes e organizar navegação, contato e referências institucionais. Usar o endereço principal do catálogo e acesso aos dois polos. O aviso de demonstração fica nas prévias, separado da navegação institucional. [Auditoria T01-04 e T01-07](../.sdd/ux-refinement-v2/AUDITORIA.md) |
| Sobre e Formação | Sobre repete o próprio título na abertura e os fundamentos do jogo no texto dos idealizadores e nos pilares. Formação tem uma faixa só para o H1, seguida de outra abertura. A instrução para consultar turmas repete o link de vagas. | Editar os trechos repetidos, reunir H1 e metodologia na mesma abertura e manter as informações aprovadas nos blocos onde ajudam a leitura. [Auditoria T01-03 e T01-08](../.sdd/ux-refinement-v2/AUDITORIA.md) |
| Rótulos e FAQ | Home e Notícias usam rótulos diferentes para a consulta de Conquistas. O FAQ e a seção dos polos repetem os endereços completos. | Padronizar os links editoriais de Conquistas. No FAQ, citar os dois polos e levar às rotas e endereços já disponíveis em Matrículas. [SPEC-036](SPEC-036-autoridade-esportiva-home.md) · [SPEC-038](SPEC-038-refinamento-matriculas.md) |

As correções de texto se limitam a essas ocorrências. A revisão adota a grafia Aceffut nas superfícies editadas e preserva nomes próprios, endereços, categorias, dados e avisos aprovados.

# DESIGN-019 — História institucional da Aceffut

```yaml
id: DESIGN-019
owner: EPMDEVTECH
created: 2026-12-02
status: approved
approved_at: 2026-12-02
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-019
level: AA
```

Em `/sobre`, os marcos entram após o painel de idealizadores e antes dos valores. O H1 e o painel existentes apresentam a instituição. O H2 “Marcos da Aceffut” introduz uma lista cronológica única. Cada entrada tem uma data com `time`, título, uma frase e um link com o nome da fonte. A prévia apresenta o aviso “Cronologia em revisão editorial” acima da lista.

No desktop e no tablet largo, as datas ficam em uma coluna à esquerda, alinhadas com o início do texto. No celular, a data vem acima do título, com separadores finos entre os itens. As entradas usam a superfície creme de Sobre, data em Barlow Condensed bordô, texto nos tokens atuais e links sublinhados com foco visível. A ordem de leitura e de tabulação acompanha a cronologia. A lista fica no HTML pré-renderizado e dispensa carregamento assíncrono.

O estado sem conjunto elegível exibe a apresentação atual de Sobre. A elegibilidade de ao menos dois marcos é calculada no build. Na primeira entrega, os três candidatos compõem somente a prévia local, depois do aceite do responsável. A exposição no build público depende do aceite editorial de publicação.

Aceite registrado na conversa para a prévia local em 2026-12-02.

Com o aceite editorial dos três marcos para o build público em 2026-12-02, a cronologia passa a aparecer com a mesma composição nos dois modos. O aviso editorial aparece na prévia quando o conjunto inclui um marco que ainda está em revisão.

# DISC-034 — Notícias, galeria e apoiadores na Home

```yaml
id: DISC-034
owner: EPMDEVTECH
created: 2026-12-04
status: approved
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
```

Famílias e comunidade esportiva precisam encontrar publicações e fotografias com pouco esforço. A presença de marcas confirmadas permite conhecer quem apoia a Aceffut e seguir para a página institucional.

| Estrutura | Estado observado |
| --- | --- |
| Notícias | A Home exibe uma publicação do catálogo em cada build. O catálogo tem uma publicação pública, duas notícias esportivas em revisão e três rascunhos. A listagem já está em `/noticias`. [Fluxo editorial](../docs/EDITORIAL_WORKFLOW.md) · [SPEC-031](SPEC-031-destinos-editoriais-da-home.md) |
| Aceffut na mídia | O checkout tem uma listagem editorial e carece de um bloco com esse nome. A Gazeta de Toledo publicou em 13/10/2023 uma reportagem sobre a participação da Aceffut em competição em Curitiba. A reportagem já é citada no acervo social. Propõe-se um link identificado pela data e pelo veículo na própria listagem de Notícias. [Reportagem original](https://gazetadetoledo.com.br/aceffut-aer-sadia-helte-participa-de-competicao-em-curitiba/) · [DISC-026](DISC-026-projetos-sociais.md) |
| Galeria | O catálogo contém 12 fotos autorizadas, uma seleção de seis e derivados responsivos. A composição editorial da Home já foi usada no projeto, e `/galeria` contém o acervo completo. [SPEC-005](SPEC-005-galeria-editorial.md) · [SPEC-017](SPEC-017-publicacao-conteudo.md) |
| Apoiadores | Vertys Solar Group, Primato Cooperativa Agroindustrial e Omegasat Tecnologia e Segurança estão confirmadas com arte aprovada. A página temática já diferencia marcas confirmadas de demonstração. [Inventário](../src/data/sponsors.ts) · [SPEC-004](SPEC-004-vitrine-de-apoiadores.md) |

A T06 propõe incluir os catálogos existentes na Home, usar uma única entrada editorial para publicações e imprensa e preservar as páginas temáticas como destinos de aprofundamento. A publicação de notícias em revisão e a aprovação de novas marcas mantêm seus fluxos editoriais.

# DESIGN-007 — Direção de arte restaurada da ACEFF

```yaml
id: DESIGN-007
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
discovery: DISC-007
related: [SPEC-007]
level: AA
```

As capturas aprovadas da galeria e o hero de `93aaf1b` orientam a composição. O design reaproveita a tipografia e os tokens institucionais existentes. A superfície clara da galeria e do mural segue os designs aprovados. O hero mantém a superfície escura, o título central e os dois CTAs. [Referências e comparativo](../docs/audits/PREMIUM_VISUAL_RESTORATION.md)

## Composição por superfície

| Superfície | Proposta |
| --- | --- |
| Hero | Recuperar a fotografia como fundo, o alinhamento central, a hierarquia, a ordem, as dimensões de referência e o agrupamento dos textos e ações de `93aaf1b`. Reenquadrar a foto da equipe por breakpoint e verificar rostos, troféu, posição do texto e contraste. Priorizar a própria foto e a variante integral existente. Se a região ocupada pela equipe não couber com o texto central, documentar a limitação com capturas e testar uma foto real alternativa do acervo, preservando a estrutura. |
| Galeria na home | Em desktop, a foto 1 ocupa aproximadamente a metade esquerda em quadro vertical e atravessa duas linhas. As fotos 2 e 3 são horizontais, lado a lado no alto à direita. A 4 ocupa toda a largura da coluna direita abaixo delas. A base tem duas fotos horizontais de peso equivalente. Usar como ponto de partida a celebração com taça, condução de bola, volta olímpica, comemoração, equipe perfilada e comunidade. Ajustar proporções e recortes por assunto. Selecionar outro registro real quando o arquivo não preservar a ação ou o grupo no espaço disponível. |
| Tablet, celular e filtros | No tablet, conservar a distinção entre destaque e complementos. No celular, abrir com a foto principal em toda a linha e distribuir os complementos em uma ou duas colunas conforme a proporção. Usar o primeiro registro relevante como destaque em seleções filtradas e distribuir os demais na ordem editorial, com a última linha ocupada apenas por conteúdo existente. |
| Galeria completa e visualizador | Usar proporções compatíveis com a orientação de cada foto e a ordem do acervo. As imagens de galeria abrem por toque, clique ou teclado. A ampliação conserva a foto integral, os controles existentes e a legenda editorial quando confirmada. |
| Fotografias institucionais e notícias | Integrar fotos e retratos ao layout de Sobre, Formação, Treinos e notícias, com proporção compatível e sem bordas, caixas, fundos laterais ou cantos decorativos. Manter abaixo da foto somente legendas editoriais com informação confirmada. Os controles de filtro e os demais componentes funcionais conservam a apresentação vigente. |
| Apoiadores | Exibir Vertys, Primato e Omegasat na prévia local junto à galeria. Usar as artes originais e a composição clara aprovada, com moldura externa, escudo, CTA e distribuição centralizada. Manter a identificação de demonstração no mural. A versão pública usa o estado e os critérios de elegibilidade da SPEC-004. |
| Arquitetura da informação | Retirar o bloco “A ACEFF em quadra” e seus dois CTAs da home. Os links de cabeçalho e rodapé continuam levando a `/campeonatos`. “ACEFF em imagens” conserva título, subtítulo, filtros e CTA “Ver galeria completa” quando disponível. Retirar o texto “Prévia editorial para aprovação” da seção fotográfica. |

## Estados e acessibilidade

A home e a página completa usam o acervo elegível em cada contexto. Seleções vazias têm mensagem e retorno por “Todos”. Na ausência de acervo adicional, a home mantém a seção e a rota completa segue a regra de publicação existente. Reservar o espaço das fotos pelas dimensões e proporções dos ativos. Falhas de mídia entram na verificação de rede e build. Os acionadores e CTAs têm contraste AA e foco visível. Preservar `aria-pressed`, navegação por setas, Escape, foco inicial e retorno ao acionador no lightbox. A demonstração continua restrita a loopback e o build público mantém a filtragem de fotos, vínculos e artes.

## Aprovação

G2 aprovado por Elessandro / EPMDEVTECH em 2026-11-24.

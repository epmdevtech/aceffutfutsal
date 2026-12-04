# DISC-038 — Refinamento visual e responsividade

```yaml
id: DISC-038
owner: EPMDEVTECH
created: 2026-12-04
status: approved
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
```

Linha de base `6a1d22d`, nos builds público e `prototype`, a 390, 768 e 1440 px. A inspeção cobriu a Home, Sobre, Formação, Notícias, Galeria, Apoiadores e Matrículas. Conferiu ordem visual, respiros, grades, contraste, títulos, áreas de interação, proporções das imagens e controles globais. [Capturas e medições](../.sdd/ux-refinement-v2/evidencias/t10/antes/)

| Achado | Evidência | Efeito |
| --- | --- | --- |
| Destaque esportivo em tablet | A 768 px, o título da prévia quebra `Sub-12` após o hífen, com o número isolado na linha seguinte. [Captura](../.sdd/ux-refinement-v2/evidencias/t10/antes/previa-conquistas-768.jpg) | Prejudica a leitura imediata da categoria e aumenta o peso do título na composição de duas colunas. |
| Capa da única notícia em mobile | A 390 px, a capa ocupa 205 dos 342 px da área editorial. O título começa abaixo da capa, depois de uma faixa lateral vazia de 137 px por 256 px de altura. [Captura](../.sdd/ux-refinement-v2/evidencias/t10/antes/publico-noticia-home-390.jpg) | O leitor percorre a altura inteira da imagem antes de chegar ao título da publicação. |
| Controles de Notícias | Os oito filtros medem 30 px de altura. Outros controles da jornada usam alvos de 44 px. [Captura](../.sdd/ux-refinement-v2/evidencias/t10/antes/publico-noticias-filtros-390.jpg) | A área menor exige mais precisão no toque. |

As três larguras ficaram livres de rolagem horizontal. A leitura das seções alterna fotografia, conteúdo editorial, vitrine e CTA de encerramento. As variantes de imagem carregaram, com os rostos principais enquadrados e os logotipos proporcionais. A inspeção do menu, do rodapé e do retorno ao topo confirmou leitura, foco e espaço para o crédito. [Medições](../.sdd/ux-refinement-v2/evidencias/t10/antes/) · [QA de navegação](../reviews/REV-041-navegacao-consistencia-editorial.md)

# REV-038 — Notícias, galeria e apoiadores na Home

```yaml
id: REV-038
task: TASK-040
spec: SPEC-037
type: [design, code]
status: approved
date: 2026-12-04
reviewer: Elessandro / EPMDEVTECH
scope: build público local e prévia prototype
commit: 710cb6f
```

[Design](../specs/DESIGN-034-noticias-galeria-apoiadores-home.md) · [Critérios de aceite](../specs/SPEC-037-noticias-galeria-apoiadores-home.md)

| Critério | Evidência |
| --- | --- |
| CA-01 | Uma publicação com resumo e capa fotográfica no público. Três na prévia, com as duas em revisão identificadas. Playwright conferiu a ordem, os links e as datas. Vitest cobriu a omissão do bloco vazio e o limite de três. |
| CA-02 | “Aceffut na mídia” abre a referência editorial em `/noticias#aceffut-na-midia`. React e SSG usam o mesmo componente. A reportagem original da Gazeta de Toledo confirma a data de 13/10/2023. |
| CA-03 | Seis fotos do acervo em cada build, sem repetir as imagens anteriores na Home. As derivadas decodificam e os enquadramentos preservam os rostos principais. O lightbox abre a foto original, navega pelas setas e devolve o foco após Escape. O link contextual abre a galeria completa. |
| CA-04 | Vertys, Primato e Omegasat renderizam com as proporções naturais das artes e com leitura em superfície clara. O layout organiza duas marcas na primeira linha em mobile e as três em uma linha em desktop. O acesso contextual abre Apoiadores. |
| CA-05 | Inspeção em 320, 390, 768, 1366 e 1920 px sem rolagem horizontal. Contraste AA dos títulos e links medidos. Playwright verificou foco, alvos de 44 px dos links, navegação sem JavaScript e regressão do Hero, da apresentação, de Conquistas e de Projetos sociais. |

- Playwright em Chromium, com a porta local 5219 e os perfis de 390 e 1366 px. Público com 46 aprovados e 12 ignorados. Prévia com 50 aprovados e oito ignorados. Os casos ignorados são condicionais ao modo, à disponibilidade das artes demonstrativas ou ao perfil de tela.
- Vitest com 29 aprovados nas suítes de Home, galeria e apoiadores. Validação de conteúdo, builds Vite + SSG, TypeScript, ESLint, auditoria de design e Prettier aprovados.
- Evidências locais. [Público desktop](../.sdd/ux-refinement-v2/evidencias/t06/publico-noticias-1366.jpg) · [Público mobile](../.sdd/ux-refinement-v2/evidencias/t06/publico-noticias-390.jpg) · [Prévia desktop](../.sdd/ux-refinement-v2/evidencias/t06/previa-noticias-1366.jpg) · [Galeria desktop](../.sdd/ux-refinement-v2/evidencias/t06/previa-galeria-1366.jpg) · [Galeria mobile](../.sdd/ux-refinement-v2/evidencias/t06/previa-galeria-390.jpg) · [Apoiadores mobile](../.sdd/ux-refinement-v2/evidencias/t06/publico-apoiadores-390.jpg) · [Capturas e relatórios](../.sdd/ux-refinement-v2/evidencias/t06/)

## Parecer G5

Elessandro / EPMDEVTECH aprovou o design e o código da T06 em 2026-12-04 para o commit `710cb6f`. O aceite cobre os builds público local e de prévia da SPEC-037.

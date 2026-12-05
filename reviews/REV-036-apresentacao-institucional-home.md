# REV-036 — Indicadores e apresentação institucional da Home

```yaml
id: REV-036
task: TASK-038
spec: SPEC-035
type: [design, code]
status: approved
date: 2026-12-04
```

Implementação e QA concluídos. [Design](../specs/DESIGN-032-apresentacao-institucional-home.md) · [Critérios](../specs/SPEC-035-apresentacao-institucional-home.md)

| Critério | Evidência |
| --- | --- |
| CA-HOME-01 | HTML dos dois builds comparado ao baseline. Fotografia, título, texto, CTA de Matrículas e localização no Hero conferidos. O link contextual foi movido para a apresentação, conforme o design aprovado. |
| CA-HOME-02 | A faixa contém 5–17 anos e seis categorias por idade. Contagem confrontada com o catálogo e a autorização institucional. Playwright conferiu rótulos, fases e os painéis das seis categorias. |
| CA-HOME-03 | Foto da comunidade e variante WebP conferidas no catálogo aprovado da Home. O conteúdo principal tem um link para Sobre. Os parágrafos da apresentação foram comparados com Sobre, cujo HTML principal permanece idêntico ao baseline. |
| CA-HOME-04 | A imagem foi decodificada e manteve proporção natural em 320, 390, 768, 1366 e 1920 px, com empilhamento em mobile e duas colunas a partir de 768 px. Sem overflow horizontal. Playwright verificou teclado, foco e acesso a Sobre sem JavaScript. O HTML do bloco de Notícias coincide com o baseline. |

- Playwright direcionado a 390 e 1366 px. 16 testes aprovados em cada build. Três testes unitários da Home aprovados.
- Validação de conteúdo, builds Vite + SSG, TypeScript, ESLint e Prettier dos arquivos alterados passaram.
- Capturas do build público. [Desktop](../.sdd/ux-refinement-v2/evidencias/t03-home-desktop.jpg) · [Mobile](../.sdd/ux-refinement-v2/evidencias/t03-home-mobile.jpg)

## Parecer G5

Elessandro / EPMDEVTECH aprovou o G5 de design e código em 2026-12-05 para a entrega em `c7f1ef7`.

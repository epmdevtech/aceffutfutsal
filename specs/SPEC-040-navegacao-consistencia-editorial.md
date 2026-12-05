# SPEC-040 — Navegação global e consistência editorial

```yaml
id: SPEC-040
owner: EPMDEVTECH
created: 2026-12-04
status: verified
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-037
design: DESIGN-037
adrs: [ADR-0002]
tasks: [TASK-043]
```

Aplicar o [DESIGN-037](DESIGN-037-navegacao-consistencia-editorial.md) nos builds público e de prévia. A seleção de rotas continua em [SPEC-019](SPEC-019-navegacao-por-paginas.md) e a publicação de Conquistas e Transparência segue [SPEC-024](SPEC-024-acervo-esportivo.md) e [SPEC-029](SPEC-029-transparencia.md). A jornada de Matrículas e o canal de patrocínio preservam os comportamentos de [SPEC-038](SPEC-038-refinamento-matriculas.md) e [SPEC-039](SPEC-039-jornada-patrocinio.md).

| ID | Resultado verificável |
| --- | --- |
| CA-01 | Header desktop e móvel usam os mesmos destinos, preservam “Início”, a marca e Matrículas, e incluem Conquistas somente quando a rota estiver disponível. Com os catálogos atuais, o item aparece na prévia `prototype` e é omitido do público. |
| CA-02 | A página atual é indicada visual e semanticamente. Ao ler um artigo, Notícias indica a seção atual. Skip link, Escape, foco e navegação por teclado permanecem funcionais. |
| CA-03 | Footer reúne navegação, contato e informação institucional. O link para os polos abre `/matriculas#localizacao`. Transparência é oferecida somente quando elegível. O aviso de prévia tem posição própria. Permanecem a disponibilidade sob consulta, o copyright e o crédito a EPM DevTech. |
| CA-04 | Sobre tem uma ocorrência do título de abertura. Formação reúne H1 e metodologia na mesma abertura, sem instrução de vagas repetida. Home e Notícias usam “Ver conquistas por temporada” nos links editoriais. O FAQ identifica os dois polos e encaminha ao mapa e aos endereços. |
| CA-05 | Playwright verifica destinos, hierarquia, foco, menu desktop e mobile e paridade do HTML inicial e do React. Verificar contraste, alvos de interação e ajuste de 320 a 1920 px nos dois builds. |

As mudanças incidem somente nos trechos relacionados no discovery. A porta estrita 5219 e os dados existentes são suficientes para a QA.

# TASK-022 — Navegação por páginas e Home compacta

```yaml
id: TASK-022
owner: EPMDEVTECH
created: 2026-12-02
status: done
spec: SPEC-019
profile: default
```

Implementar conforme a [SPEC-019](../specs/SPEC-019-navegacao-por-paginas.md) e o [DESIGN-018](../specs/DESIGN-018-navegacao-por-paginas.md), com a troca completa no Docker para revisão.

1. Reunir a definição dos destinos e sua disponibilidade para compartilhar entre navegação, roteador e SSG. Compor as páginas com os componentes atuais.
2. Atualizar a Home, os links contextuais e a compatibilidade com endereços antigos. Preservar a seleção de categoria por URL, os limites de cada modo e as interações dos componentes.
3. Rodar build público e `prototype`, Playwright para menu, rotas, histórico, ausência de demonstração pública e jornada de matrícula, Vitest, lint e tipos. Rodar QA manual com teclado, verificação sem JavaScript, capturas mobile/desktop e teste HTTP 200/404 na porta Docker registrada 5219. Anexar o resultado à revisão G5.

### Suposições

> ⚠️ Suposição: categorias e metodologia formam um só percurso de Formação. Localização, contato e FAQ compõem o percurso de Matrículas. A aprovação valida esses agrupamentos e a Home proposta.

G1, G2 e G3 aprovados na conversa pelo responsável em 2026-12-02.

## Handoff — 2026-12-02 — TASK-022

```yaml
task: TASK-022
spec: SPEC-019
from: implementação
to: revisão independente
state: parcial
```

- **Feito:** menu por páginas, Home compacta, migração das seções e compatibilidade dos links antigos. As duas variantes estão no Docker na porta 5219. [REV-020](../reviews/REV-020-navegacao-por-paginas.md)
- **Pendente:** parecer de design e código (G5). A publicação externa segue o fluxo G6.
- **Decisão:** a SPEC-019 rege a organização em páginas. A remoção dos perfis fictícios do build público continua regida pela SPEC-018.
- **Risco:** o encaminhamento de fragmentos da Home exige JavaScript. As novas páginas e seus links essenciais funcionam com HTML pré-renderizado.
- **Próximo passo:** revisar a REV-020 e aprovar o escopo da próxima tarefa de História institucional no SDD local.
- **Arquivos tocados:** roteador e catálogo de destinos, cabeçalho e rodapé, páginas e componentes, SSG, artigo com link para Matrículas, suítes de regressão e documentos vinculados.

## Encerramento de 2026-12-03

Aceite da navegação por páginas no recorte local apresentado. [Parecer G5](../reviews/REV-020-navegacao-por-paginas.md#aceite-de-2026-12-03).

# SPEC-003 — Mural institucional de apoiadores da ACEFF Futsal

```yaml
id: SPEC-003
status: superseded
superseded_by: SPEC-004
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
discovery: DISC-003
design: DESIGN-003
adrs: [ADR-0002]
```

## Escopo

Refatorar exclusivamente a seção `#patrocinadores`, o inventário tipado de marcas, os testes e a validação de conteúdo relacionada. Preservar a arquitetura estática, as rotas, a ordem da home, os fluxos de contato e a infraestrutura. Usar os tokens de identidade aprovados no DESIGN-002 e os estados do [DESIGN-003](DESIGN-003-mural-apoiadores.md).

## Regras e contrato

- Conservar o inventário histórico em fonte interna. Usar identificador estável, nome, estado `pending | confirmed | inactive`, aprovação de publicação e, opcionalmente, logotipo e destino validados. Classificação comercial e ordem só afetam a exibição se forem aprovadas.
- Renderizar no build padrão apenas registros confirmados e com publicação aprovada. Validar arquivo local, proporções e autorização do logotipo separadamente. Aplicar fallback tipográfico se não houver logotipo utilizável.
- Disponibilizar demonstração local explícita, separada do build padrão. Sem dados aprovados, o build padrão mantém o bloco de captação sem anunciar patrocinadores. O build de produção exclui nomes, perfis e arquivos não aprovados do conteúdo público e do bundle.
- Manter URLs HTTPS oficiais verificadas e usar o nome da marca para nomear o link. O CTA usa a âncora existente de contato. A ausência de fonte, de vínculo comprovado ou de autorização fica registrada em inventário interno.
- Guardar SVG/PNG/WebP aprovados sob `public/images/sponsors/`. A versão oficial da arte e seus direitos de uso exigem registro antes de exposição.

## Critérios de aceite

| ID | Critério verificável |
| --- | --- |
| CA-01 | Grade de 2/3/4/5 colunas, sem overflow nas seis larguras, com identidade ACEFF, imagens contidas e CTA tipográfico |
| CA-02 | Vitest comprova filtro por confirmação e permissão de publicação, exclusão de inativos, fallback de mídia e link apenas quando validado |
| CA-03 | Build padrão sem nomes ou ativos pendentes no DOM, HTML estático ou JavaScript. Demonstração opt-in identificada. Testes com dados sintéticos cobrem produção com uma marca aprovada e sem marcas |
| CA-04 | Teclado, foco, nomes acessíveis, contraste, proporções, reserva de espaço, carregamento lazy e CTA até o contato conferidos no browser |
| CA-05 | Sem laranja institucional, gradientes, ícones decorativos no CTA, imagens quebradas, 403/404 de assets ou erros novos no console |
| CA-06 | Lint, formato, tipos, Vitest, Playwright e build passam pelo fluxo atual. Capturas pareadas e relatório documentam os resultados e pendências |

## Aprovação G3

Aprovado por Elessandro / EPMDEVTECH em 2026-11-24 na conversa da TASK-006. [TASK-006](../tasks/TASK-006-mural-apoiadores.md)

## Implementação

Implementação e QA local concluídos. Elessandro / EPMDEVTECH aprovou o G5 em 2026-11-24. A publicação de marcas depende da aprovação dos vínculos e das artes pela ACEFF. [REV-005](../reviews/REV-005-mural-apoiadores.md)

A composição e a regra de publicação foram substituídas pela [SPEC-004](SPEC-004-vitrine-de-apoiadores.md).

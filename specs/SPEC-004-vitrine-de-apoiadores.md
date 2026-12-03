# SPEC-004 — Refatoração visual do mural da ACEFF

```yaml
id: SPEC-004
status: verified
supersedes: SPEC-003
owner: EPMDEVTECH
created: 2026-11-24
discovery: DISC-004
design: DESIGN-004
adrs: [ADR-0002]
```

## Escopo

Substituir a composição de `#patrocinadores` da SPEC-003 e revisar seus contratos de mídia e testes. Preservar seu lugar na home, os fluxos existentes, a arquitetura estática, SSG e infraestrutura. O arquivo da referência serve à direção de composição.

## Critérios de aceite

| ID | Critério |
| --- | --- |
| CA-01 | Superfície sólida aprovada no G2, título e escudo ACEFF integrados à moldura fina, sem cards, bordas internas, células vazias ou gradientes. CTA tipográfico até `#matricula`. |
| CA-02 | Marcas reais elegíveis em linhas centralizadas, com proporções, contraste e dimensões ópticas verificadas por ativo. Com 14 marcas, desktop em 5/5/4, tablet em 3 ou 4 por linha e mobile em 2. |
| CA-03 | Produção inclui apenas vínculos confirmados com publicação e arquivo aprovados. Demonstração privada identificada uma vez, limitada a artes reais verificadas e legitimamente disponíveis para esse uso. Dados e arquivos inelegíveis ficam fora do build público. Sem arte utilizável, omitir o item. |
| CA-04 | Registrar origem e autorização por marca. Validar dimensões, formato e integridade do arquivo. Conferir SVG para conteúdo ativo, eventos e referências externas. Carregar como imagem local e usar logo oficial compatível com a superfície. |
| CA-05 | Playwright confirma estilos computados, linhas, links, teclado, foco visível, requisições, console e ausência de overflow a 320, 375, 390, 768, 1024, 1366, 1440 e 1920 px. Comparação antes/depois cobre as oito larguras. |
| CA-06 | Lint, Prettier, tipos, conteúdo, Vitest, Playwright e build passam pelos scripts existentes. Relatório registra validações, ativos e pendências. Sem artes reais suficientes para avaliar composição e reconhecimento, o aceite visual fica pendente. |

Vínculos, autorizações de publicação e classificações comerciais são decisões da instituição. O contrato de produção exige aprovação do vínculo e da arte.

G3 aprovado por Elessandro / EPMDEVTECH em 2026-11-24 para a versão clara do DESIGN-004.

A implementação passou no QA local e recebeu o G5 para a composição demonstrada. A validação óptica com o inventário aprovado permanece pendente. [REV-006](../reviews/REV-006-vitrine-de-apoiadores.md)

## Verificação de 2026-12-03

Aceite adicional da composição pública da vitrine com as três artes autorizadas pela SPEC-017. O inventário elegível da entrega é o apresentado no build público local. [Parecer G5](../reviews/REV-006-vitrine-de-apoiadores.md#aceite-de-2026-12-03).

# SPEC-002 — Auditoria transversal e refinamento ACEFF Futsal

```yaml
id: SPEC-002
title: Auditoria transversal e refinamento ACEFF Futsal
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
updated: 2026-12-03
discovery: DISC-002
design: DESIGN-002
adrs: [ADR-0002]
supersedes: null
```

## Objetivo e escopo

Ajustar o protótipo comercial nas quatro rotas públicas e nos estados de recuperação. O trabalho inclui CSS e componentes React, Markdown público, metadados e HTML pré-renderizado, testes e documentação. Preservar a estrutura e as regras de [SPEC-001](SPEC-001-site-institucional.md), com a identidade proposta pelo [DESIGN-002](DESIGN-002-refinamento-identidade-aceff.md).

A interface mantém as fotografias, o escudo, a ordem das seções, as funções de navegação, busca, filtro, galeria, matrícula, FAQ, mapa e compartilhamento. A arquitetura segue React, TypeScript, Vite, Tailwind CSS 4, SSG, Markdown, Docker, GitHub Actions e Cloudflare conforme [ADR-0002](../adr/0002-stack-frontend-ssg.md). Compras, publicação em produção, novas regras de negócio, CMS e reestruturação ficam fora da entrega.

## Requisitos e critérios de aceite

| ID | Critério | Verificação |
| --- | --- | --- |
| CA-01 | Paleta centralizada em CSS sem sistema paralelo. Bordô em CTAs, vinho no cabeçalho e rodapé, neutros na leitura, cores semânticas para feedback e tema em `#700C12`. Sem laranja, âmbar ou amarelo decorativos | Varredura de fontes renderizáveis e estilos computados nos estados padrão, hover, foco, ativo e selecionado |
| CA-02 | CTAs comerciais tipográficos. Um padrão de Lucide para os controles funcionais. Retirar gradientes decorativos, efeitos, chips, sombras e caixas que não auxiliem a leitura ou a interação | Capturas comparáveis das quatro rotas e testes de DOM, pseudoelementos e estilos computados. Registrar qualquer exceção fotográfica |
| CA-03 | Textos públicos em pt-BR, ações contextuais e ausência de placeholders indevidos, caracteres inválidos e alegações institucionais sem evidência | Revisão de componentes, FAQ, formulário, inventário, artigo publicado, rotas vazias e metadados. Verificação automatizada dos padrões determinísticos |
| CA-04 | Tarefas principais operáveis por teclado, leitor de tela e com movimento reduzido. Contraste aplicável de 4,5:1 ou 3:1 e foco visível conforme WCAG 2.2 AA | Medição de contrastes usados, verificação de alvos e foco, testes de teclado e QA assistivo |
| CA-05 | Quatro rotas públicas sem overflow nas nove larguras, imagens locais íntegras, sem erros conhecidos no console e mesmos fluxos funcionais | Playwright e inspeção local com tratamento explícito das dependências externas |
| CA-06 | HTML inicial legível sem JavaScript, quatro rotas publicadas pré-renderizadas, rascunhos fora do sitemap e do bundle, SEO individual e resposta coerente para rota/artigo ausente | Requisição direta, navegador sem JavaScript, canonical, Open Graph, Twitter Cards, JSON-LD, favicon e sitemap. Separar HTTP local e comportamento Cloudflare |
| CA-07 | Remoção de scaffolding, comentários, helpers e dependências sem uso apenas após checar consumidores. TypeScript strict e build verde | Revisão do diff, testes dos usos preservados e comparação de bundle e métricas de laboratório, quando disponíveis |
| CA-08 | Regressões determinísticas cobertas nos workflows existentes. Manter validação, permissões, Docker, deploy condicionado e evidências do QA | Validação de conteúdo, lint, formato, tipos, Vitest, build, Playwright nos dois cenários, dry-run e revisão do YAML. Diferenciar resultados locais e remotos |
| CA-09 | Design system e relatório registram tokens aplicados, decisões, evidências, comparação, riscos e pendências | Conferir `docs/DESIGN_SYSTEM.md` e `docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md` |

## Estados e dependências

- Artigo e rota ausentes devem ter resposta coerente entre SSG e React. A solução para status HTTP deve respeitar a configuração estática da Cloudflare e passar em dry-run antes de integrar ao candidato.
- Usar dados sintéticos para validação de matrícula. A confirmação oficial de contato, conteúdo e mídia segue com a instituição.
- Medir a base e o resultado com o mesmo navegador, fontes, viewport e modo de movimento. Registrar condições que afetem LCP, CLS ou medidas de interação.
- A SPEC autoriza a implementação após aprovação de G1, G2 e G3. Preservar as evidências da SPEC-001 como referência histórica.

## Aprovação G3

Elessandro / EPMDEVTECH aprovou o G3 em 2026-11-24 na conversa da TASK-005.

## Estado do QA

Em 2026-11-24, a implementação local estava concluída e a avaliação de LCP, o G5 e a execução remota estavam pendentes. Em 2026-12-03, Elessandro / EPMDEVTECH aprovou o G5 do recorte local e do ajuste da fotografia. O build de `1d8b6be` atendeu à meta móvel pela medição direta e passou em CI e Quality na `develop`. [REV-004](../reviews/REV-004-identidade-visual-aceff.md#verificação-do-sha-enviado-para-develop)

## Rastreabilidade

[DISC-002](DISC-002-identidade-visual-aceff.md) · [DESIGN-002](DESIGN-002-refinamento-identidade-aceff.md) · [TASK-005](../tasks/TASK-005-auditoria-identidade-aceff.md) · [Relatório](../docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md)

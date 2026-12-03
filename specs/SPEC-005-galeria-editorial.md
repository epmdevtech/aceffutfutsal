# SPEC-005 — Consolidação da galeria editorial esportiva

```yaml
id: SPEC-005
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
discovery: DISC-005
design: DESIGN-005
adrs: [ADR-0002]
related: [TASK-008]
```

## Escopo

Consolidar atletas e galeria em “ACEFF em imagens” na home e conservar `#galeria`, os links do menu e rodapé e o acesso a partir de Competições. Reutilizar os mecanismos existentes de React, TypeScript, Zod, Vite, SSG e testes. As demais seções, o mural de apoiadores, o blog e a infraestrutura ficam fora do escopo.

## Critérios de aceite

| ID | Critério verificável |
| --- | --- |
| CA-01 | A home tem uma única seção fotográfica e cinco a oito fotos distintas em Todos quando houver acervo suficiente. A seção independente de atletas foi retirada da home. A altura combinada cai em comparação com a linha de base nos viewports equivalentes. |
| CA-02 | Fonte tipada única com IDs estáveis, categorias múltiplas, ordenação editorial, aprovação de publicação, dimensões reais, textos alternativos e ponto focal quando necessário. Schema, validação de conteúdo e ferramenta de derivação não criam registros duplicados nem sobrescrevem a curadoria. |
| CA-03 | Os seis filtros preservam Atletas e exibem cada foto uma vez em Todos. Categorias vazias têm retorno operável. Produção usa apenas registros aprovados na galeria, em HTML e React. Fotografias já usadas fora da galeria entram na revisão de direitos sem ampliar o escopo para outras seções. |
| CA-04 | O navegador verifica composição editorial assimétrica, filtros tipográficos, recortes, ausência de overflow, overlays permanentes, gradientes, lupas repetidas e cards decorativos. A comparação antes/depois cobre 320, 375, 390, 768, 1024, 1366, 1440 e 1920 px. |
| CA-05 | Acionador por foto, teclado, foco visível e WCAG 2.2 AA. O lightbox conserva proporção, navega com setas e controles, fecha com Escape e devolve o foco ao acionador. O nome acessível e as legendas evitam duplicar informação. |
| CA-06 | O CTA tipográfico “Ver galeria completa” aponta para `/galeria` quando houver acervo aprovado relevante além da prévia. Nesse caso, rota direta e SSG entregam filtros, lightbox, metadados, canonical e sitemap. Sem acervo adicional, registrar a limitação e manter o fluxo na home sem CTA sem destino. |
| CA-07 | Miniaturas WebP responsivas com `srcset`, `sizes`, dimensões e lazy abaixo da dobra. A foto ampliada é solicitada sob demanda, e o recorte conserva elementos relevantes. Conferir requisições e comparar estabilidade visual, altura e carregamento sem inferir ganhos não medidos. |
| CA-08 | Lint, Prettier, typecheck, validação de conteúdo, build, Vitest e Playwright passam pelos scripts existentes. Verificar console, imagens, URLs, ausência de 403/404 de mídia, regressões de SSG e preservação de Docker, Cloudflare e GitHub Actions. O relatório registra as evidências e as permissões pendentes. |

## Regras editoriais

Preservar originais. Usar arquivos reais e autorização específica para publicação. Descrever o que a imagem mostra, sem identificar menores ou atribuir evento, categoria, data ou resultado sem confirmação. A versão ampliada usa a foto completa com sua proporção.

A criação de `/galeria` depende da aprovação de conteúdo útil além da seleção. Caso as permissões limitem a validação visual, registrar a condição na TASK e no relatório.

**G3** · Aprovado por Elessandro / EPMDEVTECH em 2026-11-24.

A implementação inclui a prévia completa, aprovada no G5. A publicação das fotos e a validação do catálogo público dependem das autorizações institucionais. [REV-007](../reviews/REV-007-galeria-editorial.md)

## Verificação de 2026-12-03

Aceite adicional da composição pública da galeria com as 12 fotos autorizadas pela SPEC-017. A disposição atual segue a navegação por páginas da SPEC-019. [Parecer G5](../reviews/REV-007-galeria-editorial.md#aceite-de-2026-12-03).

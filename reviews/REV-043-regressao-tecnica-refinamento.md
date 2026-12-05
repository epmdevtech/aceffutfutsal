# REV-043 — SEO, acessibilidade e performance

- Escopo. [TASK-045](../tasks/TASK-045-regressao-tecnica-refinamento.md) · [SPEC-042](../specs/SPEC-042-regressao-tecnica-refinamento.md)
- Ambiente. Builds locais público e `prototype` antes da correção em `5dd1116` e depois em `d426a3f`. A linha de base pública anterior ao refinamento foi reconstruída a partir de `a27de4d` com as mesmas dependências locais. Node 22.23.1, pnpm 10.33.0 e Chromium 159 via Playwright. A prévia de QA usou `127.0.0.2:5219` porque o serviço existente atendia em `127.0.0.1:5219`.

## SEO e indexabilidade

Com JavaScript desativado, o teste reproduziu duas meta descriptions já na Home. A inspeção estática confirmou a duplicação nas oito rotas públicas e nas quinze da prévia. Também encontrou a descrição genérica na 404 dos dois modos. O build de `a27de4d` apresenta as mesmas ocorrências públicas. [Inspeção anterior](../.sdd/ux-refinement-v2/evidencias/t11/inspecao-estatica-revisada.json) · [Reprodução Playwright](../.sdd/ux-refinement-v2/evidencias/t11/playwright-antes.log)

O SSG limpa a description genérica do template antes de gerar páginas. Cada rota válida recebe seu texto específico e a 404 fica sem description. A inspeção confirmou titles únicos, canonicals, hierarquia de headings, destinos e fragmentos internos, JSON-LD e os 38 ativos referenciados no público e 49 na prévia. O `NewsArticle` publicado mantém a data de publicação. As duas notas em revisão da prévia omitem esse dado de acordo com o estado editorial. A prévia mantém `noindex, nofollow` em todas as páginas, sitemap vazio e `Disallow: /`. O sitemap público lista as oito rotas válidas e a 404 mantém `noindex, follow`. [Inspeção final](../.sdd/ux-refinement-v2/evidencias/t11/inspecao-estatica-final.json)

## Acessibilidade e testes

- Os 25 casos selecionados do Playwright passaram em cada build, em 390 e 1366 px. Um cenário específico do menu móvel foi pulado no desktop em cada rodada. A seleção incluiu regressão sem JavaScript, metadados React, navegação, foco, FAQ, contraste do Hero e alvos de 44 px nos filtros. Os seis testes Vitest de metadados passaram. Prettier e ESLint nos arquivos alterados, TypeScript e ambos os builds passaram. [Playwright público](../.sdd/ux-refinement-v2/evidencias/t11/playwright-publico.log) · [Playwright prévia](../.sdd/ux-refinement-v2/evidencias/t11/playwright-prototype.log) · [Vitest](../.sdd/ux-refinement-v2/evidencias/t11/vitest-metadados.log)
- A auditoria conferiu 25 documentos, incluindo as duas páginas 404, com `lang="pt-BR"`, landmark principal, um H1 inicial, ordem de headings, atributo `alt` e dimensões de imagem. O Chromium confirmou os status esperados e nenhuma exceção JavaScript ou falha de recurso local nas navegações. [Inspeção estática](../.sdd/ux-refinement-v2/evidencias/t11/inspecao-estatica-final.json) · [Navegador](../.sdd/ux-refinement-v2/evidencias/t11/inspecao-navegador-final.json)
- No Chromium a 390 px, o skip link transferiu o foco ao conteúdo, o menu voltou ao acionador com Escape e a FAQ respondeu a Enter e Espaço. Em `prefers-reduced-motion: reduce`, a rolagem ficou em `auto` e as durações auditadas foram de 0,01 ms. A inspeção de contraste em fundos sólidos avaliou 444 trechos de texto no público e 885 na prévia, sem ocorrências abaixo do limiar aplicável. A amostra exclui gradientes e composições sobre imagens. [Navegador](../.sdd/ux-refinement-v2/evidencias/t11/inspecao-navegador-final.json)

## Desempenho em laboratório

Cada navegação da Home usou um contexto novo, cache desativado, terceiros bloqueados e cinco segundos de observação depois do carregamento. O perfil móvel foi 390 × 844 com DPR 1, CPU 4× mais lenta, latência de 150 ms, download de 200.000 B/s e upload de 93.750 B/s. O perfil desktop foi 1366 × 768 com DPR 1 e sem limitação adicional de CPU e rede. LCP e CLS foram coletados com `PerformanceObserver`. Menu e FAQ dos builds atuais foram exercitados depois da observação de carregamento com Event Timing, cujo limiar de observação é 16 ms.

| Perfil | LCP por amostra (s) | LCP mediano (s) | CLS máximo |
| --- | --- | ---: | ---: |
| Linha de base pública móvel `a27de4d` | 1,440 · 1,424 · 1,488 · 1,416 · 1,448 | 1,440 | 0,00237 |
| Público móvel `d426a3f` | 1,664 · 1,508 · 1,640 · 1,620 · 1,568 | 1,620 | 0,00243 |
| Prévia móvel `d426a3f` | 1,632 · 1,504 · 1,556 | 1,556 | 0,00243 |
| Público desktop `d426a3f` | 0,328 · 0,328 · 0,348 | 0,328 | 0,00088 |

O maior evento de interação observado no laboratório foi 104 ms no menu móvel dos dois builds. Na FAQ, os máximos foram 56 ms no público e 48 ms na prévia. A amostra inclui acionamento do menu, Escape e alternância da primeira pergunta por Enter e Espaço. O INP de campo permanece sem medição. [Amostras brutas](../.sdd/ux-refinement-v2/evidencias/t11/performance.json)

Na rodada inicial, o LCP móvel público aumentou 180 ms na mediana. Em três pares alternados, ficou 196, 276 e 136 ms acima da linha de base, com máximo de 1,748 s. A solicitação da mesma imagem do Hero começou em tempos próximos, mas terminou 173 a 209 ms mais tarde nos pares. Duas imagens abaixo da dobra começaram a transferir antes do término do Hero. Os recursos da navegação pública móvel transferiram aproximadamente 81 kB a mais que na linha de base, excluindo o próprio HTML. Todas as amostras ficaram abaixo de 2,5 s e o maior CLS observado foi 0,00243. [Comparação alternada e waterfall](../.sdd/ux-refinement-v2/evidencias/t11/performance-pareada.json)

Em uma cópia descartável do HTML público, `fetchpriority="low"` nessas duas imagens aumentou o LCP em 76 a 136 ms nos três pares. A alteração experimental foi descartada. [Experimento de prioridade](../.sdd/ux-refinement-v2/evidencias/t11/experimento-prioridade.json)

O experimento com variantes de 400 e 800 px para a foto institucional foi repetido com HTML e React sincronizados. A variante de 400 px economizou cerca de 34 kB no perfil móvel, com variações de LCP de +116, −68 e −56 ms em relação ao controle. Como o efeito sobre o LCP não foi consistente e o build atual atendeu à referência local, os arquivos experimentais ficaram fora da entrega. [Experimento de variantes](../.sdd/ux-refinement-v2/evidencias/t11/experimento-variantes-final.json)

O Hero usa imagens WebP com `srcSet`, `sizes`, dimensões e prioridade alta. Capa e miniaturas abaixo da dobra usam `loading="lazy"`. As duas variantes de Barlow Condensed são WOFF2 locais com `font-display: swap`. No build Vite, o JavaScript público passou de 419,41 kB para 427,59 kB (123,83 para 126,11 kB em gzip). O CSS passou de 69,79 para 69,59 kB (13,88 para 13,93 kB em gzip). Os arquivos JavaScript e CSS são idênticos nos builds imediatamente anterior e posterior à correção da meta description.

## Referências

- Acessibilidade avaliada no recorte definido na SPEC. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Referências de desempenho de 2,5 s para LCP, 0,1 para CLS e 200 ms para INP. O INP de campo depende das visitas reais e do percentil 75. [Web Vitals](https://web.dev/articles/vitals)

## Parecer G5

Elessandro / EPMDEVTECH aprovou o G5 em 2026-12-05 para a correção em `d426a3f` e as evidências de validação registradas em `f392526`. A aprovação considera o aumento medido no LCP móvel público e o máximo de 1,748 s observado em laboratório, abaixo da referência de 2,5 s.

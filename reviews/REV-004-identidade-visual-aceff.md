# REV-004 — Refinamento visual e de engenharia da ACEFF

```yaml
id: REV-004
task: TASK-005
spec: SPEC-002
type: design+code
reviewer: Elessandro / EPMDEVTECH
author: Codex
date: 2026-11-24
result: approved
reviewed_at: 2026-12-03
```

## Escopo para revisão

O diff local da `develop` parte de `c18880f`. O [design aprovado](../specs/DESIGN-002-refinamento-identidade-aceff.md) define a paleta bordô, a direção editorial e os ajustes localizados. O [relatório](../docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md) registra os achados, as verificações e as limitações. [TASK-005](../tasks/TASK-005-auditoria-identidade-aceff.md) · [SPEC-002](../specs/SPEC-002-auditoria-identidade-aceff.md)

## Evidências e pendências

- Playwright validou 71 testes em cada cenário de matrícula e verificou as quatro rotas em nove larguras. Vitest, comandos estáticos, build, Docker e dry-run do Wrangler passaram localmente.
- O Orca confirmou menu, FAQ, galeria e validação da matrícula sintética. O acervo original foi preservado e o hero recebeu uma derivada móvel.
- LCP móvel simulado de 2,98 s permanece acima da meta de 2 s. O detalhe da medição, as capturas e os limites da matriz estão no [relatório](../docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md).

## Parecer independente G5

- [ ] Comparar as quatro rotas antes e depois, verificando ordem, fotos, contraste, legibilidade, CTAs e composição responsiva.
- [ ] Revisar veracidade do texto público, sinalização do protótipo, categorias demonstrativas e vínculos de apoiadores.
- [ ] Conferir tokens CSS, controles nativos, nomes acessíveis e separação de cores semânticas.
- [ ] Revisar o fluxo estático, os metadados, a resposta 404, os testes e o tratamento de dependências.
- [ ] Registrar decisão, revisor, data e eventuais pendências.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da implementação local de identidade no recorte apresentado. A TASK-005 segue em andamento com CA-07 e CA-08 em aberto, incluindo a meta móvel da auditoria e a execução remota. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)

## Revalidação do candidato local em 2026-12-03

O `dist` servido em `127.0.0.4:5219` continuava com o SHA-256 `ccc7f879455af01c2635af761f70325303f3eb880b3e3b35c9ff86b24aa306f7` registrado na REV-033. A resposta HTML da Home foi conferida byte a byte. Foi usado Lighthouse 13.4.0 com Chromium 159.0.8154.6 e limitação simulada. O perfil móvel do Lighthouse usou 412 × 823 px e DPR de 1,75. [Artefato anterior](REV-033-regressao-integrada.md) · [Relatórios brutos locais](../.sdd/evidencias/desempenho-task-005/revalidacao/)

| Rodada | LCP por amostra (s) | Mediana (s) | CLS máximo |
| --- | --- | ---: | ---: |
| Móvel anterior, mesmo artefato | 3,791 · 2,955 · 2,944 · 3,016 · 2,871 | 2,955 | 0,00150 |
| Móvel revalidado | 3,034 · 2,877 · 3,018 · 2,883 · 3,037 | 3,018 | 0,00150 |
| Desktop revalidado | 0,647 · 0,642 | 0,645 | 0,00171 |

O CA-07 segue aberto. As cinco amostras móveis da revalidação excederam a meta de 2 s. Todos os relatórios móveis avisaram sobre a calibração de CPU. O perfil pediu uma imagem de aproximadamente 721 px (412 × 1,75), selecionou a variante de 1170 px de 199.726 bytes e deixou a de 640 px fora da seleção. A rodada da REV-033 usou outro perfil de rede e viewport. [Rodada anterior no Lighthouse](../.sdd/evidencias/desempenho-task-005/atual/) · [Método da REV-033](REV-033-regressao-integrada.md#desempenho-móvel)

O commit do refinamento `adabd59` integra a ancestralidade do SHA `93aaf1b` da `main`. Nesse SHA, CI passou, e Quality executou os dois cenários Playwright com sucesso. CI e Quality também passaram em `8a54f5f`. O CA-08 tem evidência remota do refinamento integrado. A execução remota do candidato atual depende da definição e da integração do SHA que representa o trabalho local. [CI de `93aaf1b`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45459270939) · [Quality de `93aaf1b`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45459270924) · [CI de `8a54f5f`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45665974183) · [Quality de `8a54f5f`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45665974201)

### Experimento com a fotografia do Hero

Cada versão foi servida em `/` pelo Vite Preview em loopback na porta 5219. As três rodadas alternaram as versões com o mesmo Lighthouse e perfil móvel.

| Versão | LCP por amostra (s) | Mediana (s) | TBT por amostra (ms) |
| --- | --- | ---: | --- |
| Controle | 3,137 · 3,059 · 3,252 | 3,137 | 371 · 298 · 493 |
| Derivada WebP de 800 px | 2,466 · 2,207 · 2,363 | 2,363 | 732 · 199 · 234 |
| Derivada e menor prioridade do JavaScript | 2,808 · 2,320 · 2,267 | 2,320 | 1158 · 652 · 1393 |

A derivada intermediária tem 72.280 bytes e reduziu a mediana do LCP em 0,774 s em relação ao controle. A variante que também baixou a prioridade do JavaScript apresentou TBT mais alto nas três amostras. O ajuste local inclui a derivada de 800 px e usa 1280 px como ponto de mudança de `sizes`, em conformidade com a largura real do quadro no CSS. [Relatórios do experimento](../.sdd/evidencias/desempenho-task-005/experimento-home/) · [Inventário de imagens](../docs/IMAGE_AUDIT.md)

### Build regenerado com o ajuste

O build público foi recompilado em uma cópia isolada com Node 22.23.1 e pnpm 10.33.0. As três amostras móveis no Vite Preview foram 2,444 s, 2,221 s e 2,217 s, com mediana de 2,221 s e CLS máximo de 0,00150. Todas usaram o WebP de 800 px e obtiveram 100 na auditoria automatizada de acessibilidade da Home. O Lighthouse continuou sinalizando a calibração de CPU. O `dist` do candidato revisado conservou o SHA-256 registrado na REV-033. [Relatórios da rodada](../.sdd/evidencias/desempenho-task-005/ajuste/)

A inspeção em 320, 412, 1024, 1280 e 1440 px confirmou a largura do quadro e a imagem esperada com e sem JavaScript. A comparação em 412 px preservou a composição do elenco e da taça. Conteúdo, auditoria estática, lint, Prettier, TypeScript, 62 testes unitários, os dois builds e o dry-run do Wrangler passaram. [Comparação visual](../.sdd/evidencias/desempenho-task-005/ajuste/hero-comparativo-412.png) · [Seleção por viewport](../.sdd/evidencias/desempenho-task-005/ajuste/foto-viewport.jsonl) · [Logs de QA](../.sdd/evidencias/desempenho-task-005/ajuste/)

A suíte de design do Playwright teve 16 aprovações e 4 pulos previstos por modo, tanto no público quanto na prévia `prototype`. Os pulos limitam a matriz de larguras complementares a um projeto de viewport. [Público](../.sdd/evidencias/desempenho-task-005/ajuste/playwright-publico.log) · [Prévia](../.sdd/evidencias/desempenho-task-005/ajuste/playwright-prototype.log)

Nos rastros observados, transcorreram 264 a 847 ms entre o término do carregamento da foto e sua renderização. Essa foi a maior fase do LCP nas três amostras do ajuste. O CA-07 permanece aberto. [Rastros do Lighthouse](../.sdd/evidencias/desempenho-task-005/ajuste/)

### Aceite G5 do ajuste da fotografia em 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa a alteração local que adiciona a variante WebP de 800 px e alinha `sizes` ao ponto de quebra de 1280 px. A revisão cobre o ajuste e as evidências do build isolado. O CA-07 segue aberto com LCP móvel mediano de 2,221 s diante da meta de 2 s. O CA-08 aguarda CI e Quality no SHA do candidato atualizado. [QA do ajuste](#build-regenerado-com-o-ajuste) · [TASK-005](../tasks/TASK-005-auditoria-identidade-aceff.md)

### Verificação direta do CA-07 em 2026-12-03

O Chromium 159.0.8154.6 aplicou a limitação por Chrome DevTools Protocol. O teste usou 412 × 823 px, DPR 1,75, CPU 4× mais lenta, 150 ms de latência, download de 204.800 B/s, upload de 98.304 B/s, cache frio e recursos de terceiros bloqueados. A ordem dos builds alternou a cada par de amostras e cada navegação usou um contexto novo com observação de cinco segundos após o carregamento. Os dois builds foram servidos pelo Vite Preview na porta 5219. O método lê o tempo observado pelo navegador. O modo `simulate` do Lighthouse calcula uma estimativa a partir de um rastro inicialmente sem limitação. [Script e resultado locais](../.sdd/evidencias/desempenho-task-005/fechamento/) · [Métodos de limitação do Lighthouse](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md)

| Build local | LCP por amostra (s) | Mediana (s) | CLS máximo |
| --- | --- | ---: | ---: |
| Artefato revisado na REV-033 | 2,532 · 2,548 · 2,464 · 2,512 · 2,580 | 2,532 | 0,00150 |
| Build isolado com o ajuste G5 | 1,636 · 1,584 · 1,556 · 1,436 · 1,532 | 1,556 | 0,00150 |

As cinco amostras do build com o ajuste atenderam à meta de 2 s pela medição direta. O arquivo selecionado no controle foi o WebP de 1170 px e no build ajustado foi o WebP de 800 px. O resumo SHA-256 do build ajustado foi `125216ed01a3285eeef459a61b8f3b977a811bdd9345994d8df54f2b618894c9`. Os hashes de CSS dos dois builds são distintos. [Dados brutos da medição direta](../.sdd/evidencias/desempenho-task-005/fechamento/cdp.jsonl)

No Lighthouse com limitação simulada, a nova rodada do build ajustado teve mediana de 2,433 s. Foram comparadas seis variantes em cópias temporárias. As medianas foram 2,338 s com preload antecipado, 2,305 s com AVIF e preload antecipado, 2,559 s com CSS embutido e WebP, 2,451 s com CSS embutido e AVIF, 2,351 s com hidratação do HTML da Home e 2,088 s com hidratação e AVIF. Esses protótipos ficaram fora do candidato. A evidência direta atende ao CA-07 no perfil registrado. A medição simulada acima de 2 s e a validação remota do SHA atualizado seguem registradas para o candidato. [Relatórios brutos do Lighthouse](../.sdd/evidencias/desempenho-task-005/fechamento/)

### Verificação do SHA enviado para `develop`

Com a autorização de Elessandro / EPMDEVTECH, o commit `1d8b6be0c1b4d098ba18812f823fd93c79004ea0` foi enviado para `develop`. O build local desse SHA gerou oito páginas e oito URLs no sitemap. O resumo SHA-256 do `dist` foi `b5779d3321b0d6fbcc7ab326e28c79d58a361e46031cd83b529f2d8017cd8e33`. O dry-run do Wrangler terminou com sucesso. [Logs locais](../.sdd/evidencias/desempenho-task-005/sha-remoto/)

| Build local | LCP por amostra (s) | Mediana (s) | CLS máximo |
| --- | --- | ---: | ---: |
| Artefato revisado na REV-033 | 2,692 · 2,680 · 2,484 · 2,660 · 2,608 | 2,660 | 0,00150 |
| Build de `1d8b6be` | 1,612 · 1,588 · 1,564 · 1,460 · 1,528 | 1,564 | 0,00150 |

O build do SHA enviado ficou abaixo de 2 s nas cinco medições com limitação direta no Chromium, sob as condições registradas acima. [Dados brutos](../.sdd/evidencias/desempenho-task-005/sha-remoto/cdp.jsonl)

O CI de `1d8b6be` aprovou instalação congelada, validação de conteúdo, auditoria de design, lint, formato, tipagem, Vitest e build. Quality aprovou Playwright nos dois cenários e executou com sucesso as suítes demonstrativas do mural e da galeria no cenário previsto. Com a regressão local, o dry-run e o G5 já registrados, essas execuções verificam o CA-08 e encerram a TASK-005. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47205883482) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47205883378)

# REV-053 — Redesign de Sobre a Aceffut

| Campo | Registro |
| --- | --- |
| Data | 2026-12-17 |
| Escopo | [SPEC-052](../specs/SPEC-052-redesign-sobre.md) · [TASK-057](../tasks/TASK-057-redesign-sobre.md) |
| Candidato local | `index-iS9VvqMi.js` e `index-CSlnnqD6.css`, servidos em [localhost:5219/sobre](http://localhost:5219/sobre) |
| Parecer G4 | GO para revisão humana G5 |
| Aceite G5 | Aprovado por Elessandro / EPMDEVTECH em 17/12/2026 |

## Evidências

| Critério | Resultado |
| --- | --- |
| CA-01 | As capturas mostram a moldura bordô e dourada, as três seções e o enquadramento dos idealizadores. Playwright verificou rostos e troféu na matriz de dez larguras. [390×844](../docs/audits/about-redesign/sobre-390x844.jpeg) · [768×1024](../docs/audits/about-redesign/sobre-768x1024.jpeg) · [1440×900](../docs/audits/about-redesign/sobre-1440x900.jpeg) |
| CA-02 | Playwright verificou datas, ordem, foco e destinos exatos dos três documentos. O trilho foi vertical em 390 e 768 px e horizontal no desktop, com links alinhados. |
| CA-03 | Playwright verificou o estado inicial, exclusividade, as três fotos e legendas, posição responsiva, caixa fotográfica estável e leitura dos três painéis sem JavaScript. Orca anunciou os controles como botões e títulos H3 e distinguiu os estados expandido e recolhido. [Orca](../docs/audits/about-redesign/orca.txt) |
| CA-04 | Sem overflow em 320, 390, 768 e 1440 px. Contraste de 5,66:1 a 16,41:1 nas cinco amostras. Chromium confirmou zoom real de 200%, foco preservado e foto sincronizada a 320 px efetivos. A rota mantém a canonical, o título e a âncora de Pilares. [Layout e contraste](../docs/audits/about-redesign/layout.json) · [Zoom](../docs/audits/about-redesign/zoom.json) |
| CA-05 | Build público, typecheck, formatação e lint direcionados passaram. Playwright registrou 12 aprovações e 3 saltos previstos de matrizes que não se repetem. Nenhuma dependência nova. |

O Impeccable apontou palavras isoladas na introdução, nos marcos e no texto ativo dos pilares. Após o ajuste local de quebra de linha, o reteste encontrou apenas os avisos do cabeçalho e rodapé compartilhados, que ficaram fora do escopo. [Mobile](../docs/audits/about-redesign/impeccable-390x844.json) · [Desktop](../docs/audits/about-redesign/impeccable-1440x900.json)

## Aceite G5

Elessandro / EPMDEVTECH respondeu “aprovado, efetue commit” em 17/12/2026 após a apresentação do candidato local. O aceite encerra a revisão de design e código e autoriza o commit da TASK-057.

## Regressão integrada em develop

Em `e567b4c`, as duas matrizes do Quality registraram cinco falhas no teste de destinos contextuais. O teste ainda esperava “Idealizadores da Aceffut”, e o RF-01 define o H2 “Idealizadores”. O teste dos pilares também falhou de forma intermitente quando media a foto durante a abertura do painel. A correção atualiza a asserção semântica e aguarda a posição da foto abaixo do botão em telas estreitas. [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50117253976)

O commit `1cb5dff` passou no reteste local dos três casos afetados, com 45 aprovações em cinco larguras e três repetições sem retries. A verificação integrada do mesmo SHA passou em CI e nas duas matrizes do Quality. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50167898837) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50167898921)

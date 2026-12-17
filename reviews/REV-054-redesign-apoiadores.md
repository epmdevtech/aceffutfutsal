# REV-054 — Redesign de Apoiadores

| Campo | Registro |
| --- | --- |
| Data | 2026-12-17 |
| Escopo | [SPEC-053](../specs/SPEC-053-redesign-apoiadores.md) · [TASK-058](../tasks/TASK-058-redesign-apoiadores.md) |
| Candidato | Público `index-Q_q582VU.js`, prévia `index-q9gkBHm8.js` e CSS comum `index-B2krGQOr.css` |
| Parecer G4 | GO para revisão humana G5 |
| Aceite G5 | Aprovado por Elessandro / EPMDEVTECH em 17/12/2026 |

## Evidências

| Critério | Resultado |
| --- | --- |
| CA-01 | A foto da volta olímpica usa o arquivo do acervo, o recorte 5:4 e o raio computado de 8 px. A partir de 1024 px, foto e resultados ficam lado a lado e os CTAs dividem uma linha. O painel claro e o círculo de quadra no CTA seguem a referência. [390×844](../docs/audits/supporters-redesign/apoiadores-390x844.jpeg) · [768×1024](../docs/audits/supporters-redesign/apoiadores-768x1024.jpeg) · [1440×900](../docs/audits/supporters-redesign/apoiadores-1440x900.jpeg) |
| CA-02 | Os dois períodos, descrições e destinos foram conferidos. Os casos de marcas verificaram o build público, a elegibilidade na prévia e o layout com artes sintéticas. |
| CA-03 | Playwright confirmou igualdade entre o texto exibido e copiado, ausência de confirmação antecipada, retorno ao estado inicial, foco e largura estáveis, seleção manual com API ausente ou rejeição e abertura independente do Instagram em aba protegida com navegação interceptada. Orca anunciou sucesso, falha e aviso de nova aba. [Amostra do Orca](../docs/audits/supporters-redesign/orca.txt) |
| CA-04 | Sem overflow a 320, 390, 768 e 1440 px. Contraste de 8,28:1 a 16,41:1 nas sete amostras. Zoom real de 200% manteve reflow e Tab até o Instagram. Texto e link disponíveis sem JavaScript. O caso com movimento reduzido confirmou controles expostos. [Layout e contraste](../docs/audits/supporters-redesign/layout.json) · [Zoom](../docs/audits/supporters-redesign/zoom.json) |
| CA-05 | Build público, build de prévia, typecheck e lint direcionado passaram. Playwright teve 19 aprovações no recorte público, 18 na prévia e 8 na regressão de integração, além dos saltos previstos. Os 20 testes unitários de Apoiadores e Matrículas passaram. |

O Impeccable executou somente em `/apoiadores`. O scan final teve quatro apontamentos no desktop e seis no celular, todos em conteúdo preservado. Os avisos são o texto pequeno do cabeçalho, texto cinza no rodapé e duas quebras de linha consultivas no celular, uma no texto introdutório da vitrine e outra no rodapé. [Mobile](../docs/audits/supporters-redesign/impeccable-390x844.json) · [Desktop](../docs/audits/supporters-redesign/impeccable-1440x900.json)

## Aceite G5

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite G5 de design e código. A aprovação encerra a TASK-058 no candidato local. [Prévia na porta 5219](http://localhost:5219/apoiadores)

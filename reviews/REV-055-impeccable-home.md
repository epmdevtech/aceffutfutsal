# REV-055 — Cinco findings do Impeccable na Home

| Campo | Registro |
| --- | --- |
| Escopo | [TASK-059](../tasks/TASK-059-impeccable-home.md) · [SPEC-054](../specs/SPEC-054-impeccable-home.md) |
| Ambiente | Build público na porta 5219. HTML servido idêntico a `dist/index.html`. |
| G4 | QA direcionado concluído |
| G5 | Aprovado por Elessandro / EPMDEVTECH em 17/12/2026 |

| Critério | Evidência |
| --- | --- |
| CA-01 | Eyebrow removido. O H1 no DOM e o nome acessível são “Do primeiro drible à alta competição.”. A medição confirmou três linhas visuais, foto carregada, geometria e CTA para `/matriculas`. |
| CA-02 | A 390 px, a fonte passou de 8,8 para 12 px nos dois estados. A 768 px, de 9,92 para 12 px nos dois estados. A 1440 px, de 9,92 para 14 px no normal e 12 px no compacto. Nenhum ancestral aplica escala. O compacto mantém o efeito fosco. |
| CA-03 | Os três textos passaram de `#CCB6B7` para `#F2EFEC`, sobre `#420609`. O contraste passou de 8,64:1 para 14,53:1. O crédito mantém o link dourado com 7,85:1. O Header mediu 6,01:1 no normal e pelo menos 4,79:1 no compacto, usando preto como fundo de referência para compor a superfície translúcida. Playwright confirmou geometria e retorno ao topo por teclado. |
| CA-04 | Build, typecheck e lint direcionado passaram. Playwright executou a regressão em 390 × 844, 768 × 1024 e 1440 × 900, com 20 aprovações e um salto previsto do menu móvel no desktop. Sem overflow nas três larguras. O zoom real de 200% deixou 320 px úteis e o menu abriu pelo teclado. O HTML sem JavaScript manteve o H1 e os estilos da Home. `/sobre` serviu como controle para o isolamento do Header e Footer. |
| CA-05 | Impeccable 4.13.16, apenas em `/`. A configuração padrão passou de cinco para zero findings. Retestes a 390 × 844 e 1440 × 900 encerraram com código 0. |

Em 390 × 844, o detector emitiu duas notas consultivas de quebra de linha em `#home-institutional-title` e `#home-locations-title`, fora dos cinco findings. O detector padrão informou que a checagem de hover e foco alcançou 27 de 36 controles no tempo disponível. O Playwright verificou os controles do recorte. Colorize e Polish não estavam disponíveis localmente.

## Aceite G5

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite do candidato local apresentado na REV-055. A aprovação encerra a revisão de design e código da TASK-059.

# REV-052 — Sistema fotográfico e Masonry da Aceffut

| Campo | Registro |
| --- | --- |
| Data | 2026-12-17 |
| Alvo | [SPEC-051](../specs/SPEC-051-sistema-fotografico.md) · [TASK-055](../tasks/TASK-055-piloto-fotografico.md) · [TASK-056](../tasks/TASK-056-aplicacao-fotografica-global.md) |
| Base | `bbbc923` |
| Candidato local | Público `index-B6rYGyCB.js` e prévia `index-sRTxkfpd.js`, com `index-IPd8tyin.css` nos dois modos |
| Aprovação | G5 aprovado por Elessandro / EPMDEVTECH em 17/12/2026 |

## Design e código

- O recorte semântico de 8 px cobre as superfícies editoriais inventariadas. O estudo do G2 preservou as proporções por contexto, o mosaico da Home, a Hero angular, marcas institucionais e a estrutura da linha do tempo. [Matriz e comparativos](../docs/audits/photography/README.md#candidato-funcional)
- O Masonry preserva a ordem de topo crescente e a sequência do catálogo filtrado. As doze miniaturas públicas têm uma nova variante local de 432 px a partir dos arquivos aprovados. O build descarta a variante quando o item perde elegibilidade pública. Os arquivos anteriores e originais foram preservados.
- Miniaturas são links no HTML estático, e a ativação usual abre o diálogo. O teste verificou navegação ao original após rejeição de `showModal`. O reveal continua no controlador compartilhado, e Tilt é restrito a mouse preciso na galeria completa. Os cinco volumes sintéticos confirmaram um alvo ativo e limpeza após desmontagem. [Resultados do piloto](../docs/audits/photography/pilot-volumes.json)

## QA

| Critérios | Verificação |
| --- | --- |
| CA-01 e CA-05 | Oito rotas públicas, quinze da prévia e a 404 em ambos os modos. Fotos locais decodificadas, raio computado de 8 px nas superfícies elegíveis e sem overflow nas rotas medidas. [Inventário público](../docs/audits/photography/candidate/public-inventory.json) · [Prévia](../docs/audits/photography/candidate/prototype-inventory.json) |
| CA-02 | Nove larguras com colunas 1/2/3/4 conforme G2. O teste percorreu os filtros, conferiu posições antes e depois da decodificação e a sequência do lightbox. [Capturas](../docs/audits/photography/README.md#candidato-funcional) |
| CA-03 e CA-04 | Chromium e Playwright verificaram foco, teclado, toque, zoom real de 200%, Tilt, movimento reduzido, HTML estático e falha do diálogo. Orca recebeu o foco do link e dos controles e identificou o diálogo. [Interações](../docs/audits/photography/candidate/interaction.json) · [Orca](../docs/audits/photography/candidate/orca.txt) |
| CA-06 | Builds público e de prévia, lint, typecheck, conteúdo, formatação, auditoria estática e 74 testes unitários passaram. O Impeccable manteve as mesmas ocorrências por regra nas rotas verificadas. [Resultados](../docs/audits/photography/README.md#candidato-funcional) |

### Playwright

- A suíte pública ampla antes da última otimização registrou 518 aprovações e 238 saltos previstos. Das quatro falhas, duas eram asserções desatualizadas do seletor da capa e do valor anterior de zoom. As duas do rodapé atingiram o limite de 30 s durante testes de sete larguras. Os dois casos de rodapé passaram na base e no candidato em reteste com um worker e limite de 90 s, sem mudança de código do rodapé.
- A regressão ampla da prévia registrou 75 aprovações, 24 saltos e uma falha do seletor da capa. O seletor foi corrigido e passou em 390 e 1366 px na prévia e nos cinco projetos públicos.
- Após a introdução da variante de 432 px, passaram 53 casos públicos focados e 9 da prévia, com 67 e 1 saltos previstos, respectivamente. A rodada pública inclui as asserções corrigidas, casos de acesso ao original, Tilt, geometria de Notícias e regressão de Scroll Reveal.

## Estado da revisão

**GO COM RESSALVAS para revisão G5.** O ensaio final pareado de 60 navegações encontrou LCP de 376 → 340 ms na galeria mobile e 400 → 400 ms no desktop. A transferência inicial mobile variou de 255,9 para 259,5 KiB em comparação com a base. A rodada preliminar teve um salto isolado de CLS, ausente das oito repetições instrumentadas e das medições finais. A suíte ampla e os retestes estão registrados acima. As medições são locais e não cobrem aparelhos físicos. [Desempenho](../docs/audits/photography/README.md#desempenho-do-candidato-final)

## Aceite G5

Elessandro / EPMDEVTECH respondeu “sim” em 17/12/2026 ao pedido de aprovação do G5 para o candidato local identificado acima. O aceite encerra o piloto e a aplicação global da SPEC-051, com as ressalvas de QA registradas neste parecer.

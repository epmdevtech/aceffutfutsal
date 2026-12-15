# REV-047 — Expansão de Scroll Reveal

```yaml
id: REV-047
status: approved
type: [design, code, qa]
spec: SPEC-046
tasks: [TASK-050]
baseline: REV-046
date: 2026-12-14
```

A expansão aplica o movimento aos alvos do DESIGN-042 na Home, nas rotas públicas e nas páginas condicionais da prévia. As imagens secundárias da Galeria entram com escala discreta no desktop e opacidade em telas menores. Apoiadores e Equipe recebem os divisores decorativos aprovados. [Design aprovado](../specs/DESIGN-042-expansao-scroll-reveal.md) · [SPEC-046](../specs/SPEC-046-expansao-scroll-reveal.md)

## Candidato inicial

| Item | Artefato |
| --- | --- |
| Referência aprovada | [Piloto corrigido da REV-046](REV-046-piloto-scroll-reveal.md) |
| Bundle público | `index-CScpyUBJ.js`, manifesto SHA-256 `48246e9bd3277aca88cba55693f0278039d0e4f40dce7ead328a2ab0e1d682e8` |
| Bundle da prévia | `index-LQ7Rp4Ht.js`, manifesto SHA-256 `065e4b353e3e6f68b85fccefa6ae5c723f89ac2e6ed909f7bd9ac9136674ec2f` |
| Código e estilos | [Controlador](../src/lib/scroll-reveal.ts) · [Estilos](../src/styles/scroll-reveal.css) |
| Prévia local | `http://localhost:5219` · [Build servido e rollback](../docs/audits/scroll-reveal/expansion-review/container.json) |
| Verificação | [Evidências da TASK-050](../docs/audits/scroll-reveal/expansion-review/README.md) |

## G4

As oito rotas públicas tiveram uma entrada real nos dois tamanhos de referência. O candidato preservou a primeira dobra e os controles em seis tamanhos, chegou à prévia local e passou na regressão, incluindo o reteste do simulador de Galeria. Na medição pareada, Notícias no perfil móvel permaneceu perto de 2,6 s nos dois builds, com CLS reduzido pela reserva da capa. [Cobertura e regressão](../docs/audits/scroll-reveal/expansion-review/README.md) · [Desempenho](../docs/audits/scroll-reveal/expansion-review/README.md#desempenho-de-laboratório)

## Achados e correções

| Prioridade | Achado no candidato inicial | Correção |
| --- | --- | --- |
| P2 | Galeria e Equipe desmontavam o conteúdo se `ResizeObserver` estivesse ausente ou falhasse no construtor ou na inscrição | Preservar o HTML, medir ao montar e acompanhar o redimensionamento pela janela quando o observador falhar. [Galeria](../src/features/home/GalleryMasonry.tsx) · [Equipe](../src/features/home/TeamSection.tsx) |
| P2 | A indisponibilidade de `matchMedia` interrompia controles de Equipe. A conferência também reproduziu a falha ao abrir o menu | Manter menu, retorno ao topo e carrossel disponíveis. Usar rolagem imediata se a preferência de movimento estiver indisponível. [Consulta de mídia](../src/lib/media-query.ts) |
| P2 | Com fonte tardia em Matrículas, o rótulo do primeiro polo passava para a primeira dobra e animava com a página ainda no topo | Mostrar imediatamente os alvos que entram na área visível na posição inicial de rolagem. [Controlador](../src/lib/scroll-reveal.ts) |
| P3 | O foco programático em Imprensa ou em uma pergunta do FAQ deixava temporariamente oculto o título que nomeia a região | Concluir o efeito do título no evento de foco. [Controlador](../src/lib/scroll-reveal.ts) |

## Candidato corrigido e parecer independente

| Artefato | Identificação |
| --- | --- |
| Build público | `index-Db7Uegzb.js`, manifesto SHA-256 `4b2afb974aaa69ead9b55ceeb944ab1c38a8fff50a01ce828ce4edaaf770090f` |
| Build da prévia | `index-C5gI3cc2.js`, manifesto SHA-256 `106927ebb154945449e4904653c49b64de88cfc8af937932d82211ca5e45aa11` |
| Prévia corrigida e rollback | `http://localhost:5219` · [Container](../docs/audits/scroll-reveal/expansion-review/g5/container.json) |

Em 2026-12-14, o revisor independente emitiu parecer técnico **favorável** aos dois artefatos corrigidos. Os 17 cenários independentes passaram no Chromium 159.0.8154.6. O parecer conferiu a recuperação de Galeria e Equipe em três modos de falha de medição, os controles com falha na consulta de mídia, os títulos de Imprensa e FAQ no evento de foco e a primeira dobra de Matrículas com a fonte atrasada. O revisor também checou os manifestos, o diff e a marcação das tags de artigo sem JavaScript. [Evidências do reteste](../docs/audits/scroll-reveal/expansion-review/g5/reteste.json)

## G5

| Item | Estado |
| --- | --- |
| Delegação da revisão independente | Autorizada por Elessandro / EPMDEVTECH em 2026-12-14 |
| Parecer independente de código | Favorável aos dois builds corrigidos em 2026-12-14 |
| Aceite humano de design e qualidade | Aprovado por Elessandro / EPMDEVTECH em 2026-12-14 para o build corrigido da prévia |
| Verificação final | 408 casos aprovados no público e 414 na prévia. Reteste de desempenho concluído. [Regressão](../docs/audits/scroll-reveal/expansion-review/g5/reteste.json) · [Desempenho](../docs/audits/scroll-reveal/expansion-review/README.md#desempenho-do-build-corrigido) |
| Validação remota do código | `ce799c508564a0b8b038cdf7dd33bade8e70f71a` em `develop`, com CI e os dois jobs de Quality aprovados. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49409126183) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49409126079) |
| Encerramento | G5 aprovado para os artefatos corrigidos. TASK-050 concluída |

## Handoff — 2026-12-14 — TASK-050

```yaml
task: TASK-050
spec: SPEC-046
from: Implementação e QA
to: Revisão independente e Elessandro / EPMDEVTECH
state: concluída
```

- **Feito.** Correções do G5, parecer independente favorável, regressões nos dois builds, verificação do container e aceite humano registrado.
- **Decisões.** Manter uma inscrição de revelação por rota e usar a caixa de mídia reservada para aferir a posição de Imprensa antes da decodificação. [ADR-0004](../adr/0004-sistema-de-movimento.md) · [SPEC-046](../specs/SPEC-046-expansao-scroll-reveal.md)
- **Risco.** O LCP de Notícias no perfil móvel de laboratório excede a referência de 2,5 s. Cinco pares adicionais mostraram faixas de tempo sobrepostas para o candidato inicial e o corrigido. [Reteste pareado](../docs/audits/scroll-reveal/expansion-review/g5/reteste-lcp-noticias.json)
- **Arquivos.** Controlador, estilos de Scroll Reveal, componentes editoriais, gerador de páginas, testes e [auditoria da expansão](../docs/audits/scroll-reveal/expansion-review/).

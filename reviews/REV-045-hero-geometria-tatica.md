# REV-045 — Hero com geometria tática

```yaml
id: REV-045
status: approved
type: [design, code, qa]
spec: SPEC-044
tasks: [TASK-048]
baseline: cc59c03
date: 2026-12-13
```

O candidato real reproduz o palco do G2 com painel chanfrado, contorno dourado conectado, linhas de quadra e fotografia original da equipe. CSS Grid define a composição e SVG estático define linhas e molduras. A partir de 1024 px, a foto ocupa a coluna direita. Abaixo desse ponto, o conteúdo e a ação vêm antes da foto. [Design aprovado](../specs/DESIGN-040-hero-geometria-tatica.md) · [Prévia do build real](http://127.0.0.6:5219/)

| Critério | Evidência do G4 |
| --- | --- |
| CA-01 | O palco a 1860 px coincide com o G2 pixel a pixel. A matriz compara as nove larguras pedidas e o plano de referência. |
| CA-02 | As variantes autorizadas da fotografia e os demais assets públicos mantêm os hashes do baseline. A projeção e a inspeção visual mantêm rostos e taça dentro do quadro em dez larguras. |
| CA-03 | CTA inteiro na primeira dobra nas dez larguras. Em 768 × 1024 termina em y=470,30 px. O Playwright conferiu foco, estados, destino e toque com a foto indisponível. |
| CA-04 | Zero overflow nas dez capturas e durante o redimensionamento progressivo em 19 larguras. Zoom nativo de 200%, Orca e axe conferidos. O contraste automático inconclusivo foi verificado nas superfícies e estados computados. |
| CA-05 | Após corrigir o duplo download móvel, a mediana direta ficou em 1,708 s no móvel e 0,360 s no desktop, ante 1,696 s e 0,352 s. O LCP móvel simulado passou de 3,656 s para 3,531 s e segue acima de 2,5 s. O quadro maior solicita a foto de 1170 px no desktop. |
| CA-06 | Build público e prototype, verificações estáticas, Vitest e Playwright executados. As sete rotas internas e a área após a Hero reproduziram o baseline nas comparações de 390 e 1440 px. |

[Capturas, acessibilidade e resultados de teste](../docs/audits/hero-tactical-geometry/implementation-review/README.md) · [Medições de desempenho](../docs/audits/hero-tactical-geometry/implementation-review/desempenho.md)

## Parecer para revisão G5

**Parecer técnico independente favorável** em 2026-12-14 para a Hero em `ddb4d65` e sua integração com Scroll Reveal em `ce799c5`. O Chromium verificou 13 tamanhos em cada build, de 320 a 2560 px, a primeira dobra de 1860 px, navegação por teclado com JavaScript desativado e toque com a foto indisponível. As duas variantes selecionaram uma única derivada da foto por navegação. [Sonda independente](../docs/audits/hero-tactical-geometry/implementation-review/parecer-g5-independente.json) · [Prévia integrada](http://localhost:5219/)

No ensaio independente, o LCP móvel direto mediano da Hero foi de 1,812 s no build original e 1,776 s no integrado. No desktop, foi de 0,312 s e 0,340 s. O CLS medido permaneceu em 0,00233 no celular e 0,01155 no desktop. O Lighthouse móvel simulado do G4 continua acima da referência, com 3,531 s. [Desempenho](../docs/audits/hero-tactical-geometry/implementation-review/desempenho.md)

Na prévia integrada, os oito casos Playwright aplicáveis passaram. O zoom nativo de 200% preservou reflow, foco e navegação por Enter. Em 1440 px, o arco decorativo entrou uma vez com foto e CTA visíveis desde a abertura. O arco permaneceu em repouso em 390 px e com movimento reduzido. [Zoom, arco e estados de movimento](../docs/audits/hero-tactical-geometry/implementation-review/zoom-arco-g5.json)

Em 15/12/2026, o GitHub confirmou CI e os dois jobs de navegador concluídos com sucesso para `ce799c508564a0b8b038cdf7dd33bade8e70f71a`. A Home em localhost coincidiu com o HTML da prévia local. O JavaScript e o CSS servidos coincidiram com os hashes do container registrado no G5 da integração. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49409126183) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49409126079) · [Hashes do container](../docs/audits/scroll-reveal/expansion-review/g5/container.json)

## Aceite G5

Elessandro / EPMDEVTECH aprovou o design e a qualidade da Hero no candidato integrado `ce799c5` em 15/12/2026. O aceite e o parecer independente encerram a TASK-048 e verificam a SPEC-044.

## Handoff — 2026-12-15 — TASK-048

```yaml
task: TASK-048
spec: SPEC-044
from: Implementação e QA
to: Elessandro / EPMDEVTECH
state: concluída
```

- **Feito.** Implementação, validações de G4 nos dois builds, parecer independente favorável, conferência da integração e registro do aceite humano do G5.
- **Pendente.** G6 da publicação, que tem aprovação própria.
- **Decisões.** Reusar as cores e a foto aprovadas. Isolar o tamanho intrínseco da célula da foto no Grid desktop. Manter `100vw` como estimativa conservadora do slot de imagem móvel para preservar a seleção do preload.
- **Riscos.** LCP móvel simulado acima da referência, transferência desktop maior e INP de campo sem amostra. [Desempenho](../docs/audits/hero-tactical-geometry/implementation-review/desempenho.md)
- **Próximo passo.** Confirmar o SHA e o destino de publicação no G6.
- **Arquivos tocados.** HeroSection.tsx, hero.css, design.spec.ts, photo-framing.spec.ts, documentação SDD, Design System e evidências.
- **Contexto.** Baseline em `127.0.0.3:5219`, G2 em `127.0.0.5:5219`, candidato público em `127.0.0.6:5219` e prototype em `127.0.0.7:5219` e `localhost:5219`. A alteração local no checklist da SPEC-043 segue independente da TASK-048. [Verificação do container padrão](../docs/audits/hero-tactical-geometry/implementation-review/container-local.json)

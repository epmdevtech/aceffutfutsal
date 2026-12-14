# REV-045 — Hero com geometria tática

```yaml
id: REV-045
status: in-review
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

**GO COM RESSALVAS** para avaliação humana. O candidato cumpre o arranjo aprovado e mantém as medianas diretas perto do baseline. A simulação móvel do Lighthouse segue acima da referência de LCP nos dois builds. O quadro desktop maior eleva a transferência da foto, e o CLS medido continua abaixo de 0,1. Falta o parecer independente e o aceite de qualidade do G5.

## Handoff — 2026-12-13 — TASK-048

```yaml
task: TASK-048
spec: SPEC-044
from: Implementação e QA
to: Revisão G5
state: parcial
```

- **Feito.** Implementação da Hero e validações de G4 no build público e no prototype. A rota de matrícula, o acervo e as demais páginas foram verificados.
- **Pendente.** Revisão humana de design, parecer independente de código e registro do aceite G5.
- **Decisões.** Reusar as cores e a foto aprovadas. Isolar o tamanho intrínseco da célula da foto no Grid desktop. Manter `100vw` como estimativa conservadora do slot de imagem móvel para preservar a seleção do preload.
- **Riscos.** LCP móvel simulado acima da referência, transferência desktop maior e INP de campo sem amostra. [Desempenho](../docs/audits/hero-tactical-geometry/implementation-review/desempenho.md)
- **Próximo passo.** Revisar a composição e o diff da TASK-048 contra o DESIGN-040 aprovado.
- **Arquivos tocados.** HeroSection.tsx, hero.css, design.spec.ts, photo-framing.spec.ts, documentação SDD, Design System e evidências.
- **Contexto.** Baseline em `127.0.0.3:5219`, G2 em `127.0.0.5:5219`, candidato público em `127.0.0.6:5219` e prototype em `127.0.0.7:5219` e `localhost:5219`. A alteração local no checklist da SPEC-043 segue independente da TASK-048. [Verificação do container padrão](../docs/audits/hero-tactical-geometry/implementation-review/container-local.json)

# TASK-052 — Validar e finalizar o rodapé editorial

```yaml
id: TASK-052
title: Validar e finalizar o rodapé editorial
status: done
owner: EPMDEVTECH
spec: SPEC-048
profile: default
```

## Objetivo e escopo

Finalizar o rodapé aprovado no DESIGN-044 e aplicar o reveal seletivo da SPEC-048. O recorte inclui o componente e os estilos do rodapé, a integração com retorno ao topo e Scroll Reveal, a apresentação imediata na 404, os testes afetados e as evidências de QA.

## Plano de verificação

| Critério da SPEC-048 | Verificação |
| --- | --- |
| 1 e 2 | Builds público e de prévia. Playwright de rotas, navegação, links e contato. Conferência visual em sete larguras. |
| 3 e 4 | Inspeção do SVG e dos recursos carregados. Medição da faixa de retorno ao topo durante a rolagem e teste de retorno ao estado inicial do cabeçalho. |
| 5 | Teclado, Orca, zoom de navegador a 200%, contraste, movimento reduzido e HTML sem JavaScript. |
| 6 e 7 | Lint, formatação, tipos, unitários, auditoria de design e Playwright de rodapé, cabeçalho e Scroll Reveal. Três amostras por viewport e build para LCP e CLS. |

## Handoff — 2026-12-16 — TASK-052

- **Estado.** Implementação e QA locais registradas na REV-049. G1, G2, G3 e aceite visual do G5 registrados para Elessandro / EPMDEVTECH em 2026-12-16. A revisão independente de código segue pendente.
- **Feito.** Aplicado o reveal seletivo com a 404 imediata. Corrigidos os seletores da Hero em Home e Design, o lint do teste e o gradiente do botão. A grade passou a reservar a faixa lateral do botão durante a rolagem. Os builds geraram oito páginas públicas e quinze de prévia, além da 404 em cada modo. As capturas, a validação de zoom e os anúncios do Orca estão no [relatório do candidato](../docs/audits/footer-editorial/README.md).
- **Pendente.** Obter revisão independente de código no G5. A configuração local 5222 foi movida para uma cópia temporária. A QA usou o Playwright padrão em rede isolada na porta 5219.
- **Decisão.** Aplicar reveal seletivo nos grupos elegíveis do rodapé e manter a 404 imediata. [SPEC-048](../specs/SPEC-048-rodape-editorial.md#decisão-de-escopo-para-g3)
- **Evidências.** A [REV-049](../reviews/REV-049-rodape-editorial.md) registra a QA. O [relatório visual](../docs/audits/footer-editorial/README.md) vincula capturas, medições e anúncios do Orca.
- **Verificação.** Executar lint, tipos, unitários, build, Playwright, smoke das rotas e 404, foco, 200% de zoom, reduced motion e HTML sem JS. Repetir medidas em builds equivalentes antes de concluir sobre desempenho. Registrar G4 e submeter G5 para revisão humana e independente.
- **Arquivos do protótipo.** `Footer.tsx`, `footer.css`, `back-to-top.css`, `routes.tsx`, `main.tsx`, `scroll-reveal.ts` e testes E2E relacionados. A alteração de documentação da SPEC-043 pertence a outro escopo e será preservada.
- **Risco residual.** A âncora de Notícias falhou uma vez na primeira matriz integrada. Passou em cinco repetições no candidato, cinco na base e no reteste integrado completo do recorte.
- **Próximo passo.** Revisar o código do candidato da REV-049 no G5.
- **Prévia para revisão.** O build público validado está no contêiner local em `http://localhost:5219`. O Chromium verificou a entrada do rodapé e o CTA diretamente nessa URL. [Registro](../reviews/REV-049-rodape-editorial.md#prévia-no-localhost)
- **Arquivos tocados na finalização.** Rodapé, botão de retorno ao topo, rotas, 404, controlador Scroll Reveal, testes Playwright, documentos SDD e evidências em `docs/audits/footer-editorial/`.

## Handoff — 2026-12-17 — TASK-052

```yaml
task: TASK-052
spec: SPEC-048
from: revisão técnica e QA
to: Elessandro / EPMDEVTECH
state: concluída
```

- **Feito.** Revisão de código de `0d178da` e reteste em `bbbc923`. A [REV-049](../reviews/REV-049-rodape-editorial.md#parecer-de-código-em-17122026) reúne o parecer e a evidência atual.
- **Aceite.** Elessandro / EPMDEVTECH aprovou o G5 em 17/12/2026. [Registro do aceite](../reviews/REV-049-rodape-editorial.md#aceite-g5)
- **Decisão.** O parecer considera o reveal seletivo aprovado na [SPEC-048](../specs/SPEC-048-rodape-editorial.md#decisão-de-escopo-para-g3) e a integração efetiva com o commit posterior de Notícias.
- **Risco.** A falha intermitente anterior da âncora de Notícias segue no histórico do G4. Consulte o reteste de 17/12 na REV-049.
- **Próximo passo.** Referenciar o aceite G5 na preparação da próxima release que incluir o rodapé editorial.
- **Arquivos tocados.** TASK-052, SPEC-048, REV-049, `PROJECT.md` e `knowledge/stack.md`.

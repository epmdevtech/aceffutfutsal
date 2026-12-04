# REV-039 — Refinamento da jornada de Matrículas

```yaml
id: REV-039
task: TASK-041
spec: SPEC-038
type: [design, code]
status: approved
date: 2026-12-04
reviewer: Elessandro / EPMDEVTECH
scope: build público local e prévia prototype
commit: 7f19ad2
```

[Design](../specs/DESIGN-035-refinamento-matriculas.md) · [Critérios de aceite](../specs/SPEC-038-refinamento-matriculas.md)

| Critério | Evidência |
| --- | --- |
| CA-01 | A chegada direta apresenta a consulta genérica. Formação encaminha as seis categorias. Sub-11 funciona por URL direta e Sub-17 mantém o contexto após recarga e retorno. Valores desconhecidos, vazios, em caixa incorreta e repetidos usam a versão genérica. |
| CA-02 | Playwright copiou o texto integral genérico e por categoria, verificou o anúncio e a seleção manual em falha. A mensagem usa apenas o marcador `[idade]`. O link para o perfil oficial abre uma aba com `window.opener` nulo. |
| CA-03 | Jardim Panorama e Colégio Vicentino Incomar têm endereço e rota disponíveis antes da seleção do polo. A navegação por marcador e a cópia do endereço ativo passaram com os dois polos. |
| CA-04 | O FAQ informa Instagram, faixa de 5 a 17 anos, seis categorias e os dois endereços. Os testes abriram e fecharam respostas por teclado e confirmaram a expansão com JavaScript desativado. |
| CA-05 | O resumo dos polos encerra a Home com acesso a Matrículas. Os dois endereços aparecem no HTML e o mapa é instanciado somente em Matrículas. O CTA anterior do Hero continua acessível. |
| CA-06 | Inspeção em 320, 390, 768, 1024, 1366 e 1920 px. Sem rolagem horizontal nas rotas verificadas. Alvo mínimo medido de 44 px e contraste mínimo de 4,97:1 na página de Matrículas. |

- Playwright direcionado a Matrículas, Formação, polos, FAQ e ao CTA da Home. 22 aprovados em cada build com os perfis de 390 e 1366 px. Instagram, rotas externas e tiles do mapa foram interceptados no navegador.
- Validação de conteúdo, builds Vite + SSG, TypeScript, ESLint e Prettier dos arquivos afetados passaram.
- Evidências locais. [Matrículas desktop](../.sdd/ux-refinement-v2/evidencias/t07/publico-geral-1366.jpg) · [Categoria em mobile](../.sdd/ux-refinement-v2/evidencias/t07/publico-categoria-390.jpg) · [Polos em mobile](../.sdd/ux-refinement-v2/evidencias/t07/publico-polos-390.jpg) · [FAQ em mobile](../.sdd/ux-refinement-v2/evidencias/t07/publico-faq-390.jpg) · [Resumo na Home](../.sdd/ux-refinement-v2/evidencias/t07/publico-home-1366.jpg) · [Capturas e relatórios](../.sdd/ux-refinement-v2/evidencias/t07/)

## Parecer G5

Elessandro / EPMDEVTECH aprovou o design e o código da T07 em 2026-12-04 para o commit `7f19ad2`. O aceite cobre os builds público local e de prévia da SPEC-038.

# REV-046 — Piloto de Scroll Reveal

```yaml
id: REV-046
status: approved
type: [design, code, qa]
spec: SPEC-045
tasks: [TASK-049]
baseline: ddb4d65
date: 2026-12-14
```

O candidato local aplica o piloto na Home e protege o retorno ao topo e o mapa na ausência da API de interseção. O controlador TypeScript observa os alvos declarados por rota, inicia uma entrada por alvo e libera os registros ao revelar ou desmontar. Os estados em CSS preservam o conteúdo inicial, os controles e o movimento reduzido. [Design aprovado](../specs/DESIGN-041-scroll-reveal.md) · [Manifestos do build](../docs/audits/scroll-reveal/implementation-review/paridade-do-build.json)

A primeira prévia local da SPEC-045 foi verificada no Chromium em desktop e celular. [Registro inicial do container](../docs/audits/scroll-reveal/implementation-review/container-local.json)

## Candidato inicial para o parecer independente

O parecer inicial revisou os dez arquivos de implementação e teste da TASK-049 sobre a base `ddb4d65`. O manifesto ordenado por caminho tem SHA-256 `37c51b3ccaef972a0645a6fcff6540204060a18b972f0303c42b68f7ab275734`. Os manifestos daquele candidato constam da evidência do G4. [Recorte da tarefa](../tasks/TASK-049-piloto-scroll-reveal.md) · [Arquivos e resultados](../docs/audits/scroll-reveal/implementation-review/README.md)

| Critério | Evidência do G4 |
| --- | --- |
| CA-01 | HTML e navegação essenciais verificados sem JavaScript nas rotas públicas e em amostras da prévia. Na Home, o atraso do script preservou os links e a foto principal. Atributos e arquivos das variantes da Hero e da apresentação coincidiram com a base |
| CA-02 | Traço decorativo somente em desktop, máscara desktop e opacidade mobile conferidos em runtime. Texto, polos, intervalos e destinos dos CTAs verificados pelo Playwright. [Capturas e gravação](../docs/audits/scroll-reveal/implementation-review/README.md#matriz-visual) |
| CA-03 | Testes de uma entrada por alvo, limpeza do observador e navegação ida e volta. O Chromium restaurou 778 px após reload pelo histórico. O cenário de cache persistido foi exercitado por evento simulado, pois o browser de automação recarregou o documento |
| CA-04 | Foco, âncora e preferência reduzida na carga e durante a sessão passaram. O Orca anunciou o título da apresentação e os links do piloto. [Orca](../docs/audits/scroll-reveal/implementation-review/orca.txt) |
| CA-05 | A Home e Matrículas mantiveram o conteúdo quando a API estava ausente ou a inscrição falhou. O mapa usou medição direta com `ResizeObserver` e preservou as rotas sem ele. Uma falha durante a liberação do Scroll Reveal restaurou os alvos preparados |
| CA-06 | 48 cenários em oito rotas, sem overflow, erros de página ou falhas locais de recursos. O piloto passou no zoom nativo de 200%, em ultrawide e em paisagem móvel. [Matriz](../docs/audits/scroll-reveal/implementation-review/viewports.json) · [Zoom e histórico](../docs/audits/scroll-reveal/implementation-review/zoom-historico.json) |
| CA-07 | No reteste móvel, LCP mediano da Home de 1,676 s para 1,688 s, com a mesma foto e CLS igual na rodada pareada. Crescimento de 1.249 bytes de JavaScript transferido e mesma contagem de requisições nas rotas medidas. Contadores de nós e listeners estáveis em seis ciclos. [Desempenho](../docs/audits/scroll-reveal/implementation-review/README.md#desempenho-de-laboratório) |
| CA-08 | Lint, formato, tipos, auditoria de design, 63 testes unitários e os dois builds aprovados. Playwright com 373 casos aprovados no público e 377 na prévia. [Relatório de QA](../docs/audits/scroll-reveal/implementation-review/README.md) |

## Encaminhamento ao G5

**GO COM RESSALVAS para revisão do piloto.** O reteste manteve Notícias acima da referência de 2,5 s em ambos os builds. A avaliação de desempenho foi de laboratório. INP de campo, fluidez em aparelhos físicos e restauração real de um documento em cache continuam sem evidência deste ensaio.

### Parecer independente inicial em 2026-12-14

**Mudanças solicitadas.** Um revisor independente Codex reproduziu os dois bloqueios no bundle do candidato inicial em jsdom. A checagem de tipos e a integridade do diff passaram.

| Achado | Severidade | Requisito e reprodução |
| --- | --- | --- |
| Falha de medição do mapa | Bloqueante | RF-08. Uma exceção no construtor ou na inscrição direta do `ResizeObserver` removeu `main` e os dois links de rota em Matrículas. A falha na inscrição tardia também escapou |
| Conclusão de fragmento atrasada | Bloqueante | RF-06. Ao mudar para `#home-institutional-title`, o bloco ancestral ficou preparado durante `hashchange` e até o próximo quadro |
| Inicialização fora da proteção | Recomendado | RF-07. A inicialização de preferências e listeners podia lançar antes do fallback. A ausência simulada de `matchMedia` removeu `main` na Home |

### Parecer independente após as correções em 2026-12-14

**Favorável.** O revisor independente Codex confirmou que os dois bloqueios foram resolvidos e que o tratamento de inicialização mantém a Home em repouso se as APIs de movimento faltarem. O parecer se refere ao manifesto de código e testes `793b99b5ee232abc689b5af93f4dc3eceae4202fe0b658ca51fb3161e07a3627`.

O revisor confirmou oito cenários em cada build com jsdom. No Chromium, os seis testes novos detectaram as falhas no candidato anterior. No candidato corrigido, as suítes do piloto, da Home e de HTML estático passaram com 51 casos e 15 pulos previstos em cada modo. A prévia atualizada confirmou o estado final no evento nativo de fragmento nos dois tamanhos. [Manifestos e reteste](../docs/audits/scroll-reveal/implementation-review/reteste-g5.json) · [Verificação do container atualizado](../docs/audits/scroll-reveal/implementation-review/container-g5.json) · [Prévia do piloto](http://localhost:5219/)

| Campo | Registro |
| --- | --- |
| Revisão independente de código | Parecer favorável ao candidato corrigido |
| Aceite humano de design e qualidade | Aprovado por Elessandro / EPMDEVTECH em 2026-12-14 para o candidato corrigido |
| Expansão para as demais páginas | TASK-050 liberada |

## Handoff — 2026-12-14 — TASK-049

```yaml
task: TASK-049
spec: SPEC-045
from: Implementação e QA
to: Revisão G5
state: concluída
```

- **Feito.** Piloto validado em G4, correções solicitadas no G5 testadas nos dois modos, parecer independente favorável e aceite humano registrado.
- **Decisões.** Ativar somente os alvos aprovados da Home, concluir o efeito no foco ou fragmento e limpar propriedades de transição ao chegar ao repouso. [ADR-0004](../adr/0004-sistema-de-movimento.md)
- **Riscos.** Notícias acima da referência móvel nas medições dos dois builds. Sem dados de campo e sem restauração real por bfcache no perfil de automação. Um pequeno acréscimo de JavaScript chega aos dois builds.
- **Próximo passo.** Executar a [TASK-050](../tasks/TASK-050-expansao-scroll-reveal.md) com o piloto corrigido como base.
- **Arquivos.** Rotas React, controlador, CSS, Hero, apresentação e polos da Home, retorno ao topo, mapa, testes Playwright, documentação de design e os registros SDD desta tarefa.

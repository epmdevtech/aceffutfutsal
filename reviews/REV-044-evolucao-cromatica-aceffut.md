# REV-044 — Evolução cromática da Aceffut

```yaml
id: REV-044
status: approved
type: [design, code, qa]
spec: SPEC-043
tasks: [TASK-046, TASK-047]
baseline: 439dfc9
date: 2026-12-13
approved_by: Elessandro / EPMDEVTECH
approved_at: 2026-12-13
```

Candidato local implementado a partir do design aprovado. A [prévia do candidato](http://127.0.0.3:5219/__revisao/) abre comparações e destinos reais. O container usa Vite preview na porta registrada. O catálogo condicional foi gerado e ensaiado no modo prototype. [SPEC-043](../specs/SPEC-043-evolucao-cromatica-aceffut.md) · [Evidências](../docs/audits/audit-60-30-10/implementation-review/README.md)

| Critério | Evidência local |
|---|---|
| CA-01 | Sitemap com oito URLs e dez respostas de rota conforme esperado em cada viewport. HEAD e navegação sem JS dos fallbacks cobertos no Playwright. |
| CA-02 | Formação com metodologia branca, abertura vinho e painel ativo vinho. Teste de seis categorias confere idade, destino e ausência do número redundante. O vermelho sem mídia diminuiu em cada tamanho e passou de 69,65% para 41,80% na média. |
| CA-03 | CTA com estados dourado, creme, ouro escuro e foco branco. A 768 × 1024, termina em y=957,73. Alvo /matriculas preservado. |
| CA-04 | RGB #514744 unificado nos consumidores de Sobre, Localização e Equipe. Aliases e overrides de --accent preservados. |
| CA-05 | Zero overflow nos 50 cenários e no reflow a 320 px. Home e Formação passaram no zoom nativo a 200% e 400%, com foco alcançável por Tab. Axe-core 4.12.1 sem violações nos dez cenários de rota a 390 px. Para a seta decorativa do Hero, inconclusiva no axe, a inspeção confirmou a cor do rótulo em fundo opaco, com contraste de 7,51:1 em repouso e 6,46:1 pressionada. O Orca anunciou CTA, títulos da metodologia, link de etapas, categoria, idade, seleção e link de consulta. [Ensaio com Orca](../docs/audits/audit-60-30-10/implementation-review/measurements/orca.txt) |
| CA-06 | Build público e prototype, typecheck, lint, formatação, auditoria estática e 63 testes unitários passaram. As dez capturas da primeira dobra de Home e Formação são idênticas em pixels às de G2. Arquivos em public idênticos ao baseline. |

Playwright público nos cinco projetos de teste: 360 aprovados, 50 pulados pelos próprios filtros de cenário. Testes direcionados em prototype: 25 aprovados, cinco pulados. O candidato acusa 13,81 kB gzip de CSS ante 13,93 kB no baseline. JavaScript gzip permanece em 126,09 kB ante 126,11 kB.

## Parecer G5

Elessandro / EPMDEVTECH aprovou visualmente o candidato local em 13/12/2026 após a confirmação da SPEC-043 no container padrão. A revisão técnica independente de código e design foi favorável, sem achados bloqueantes. O revisor foi um agente separado, sem participação na implementação. Elessandro / EPMDEVTECH deu o aceite formal do parecer de código em 13/12/2026, concluindo o G5 do candidato local.

O parecer cobre o diff de `src/` e `tests/` sobre `439dfc9`. O SHA-256 da saída de `git diff 439dfc9 -- src tests` é `b9872b51aee5e68feee70513395cb675e8c5a52b0e3e76597c29a24eff05de4a`.

### Verificações independentes

| Critério | Verificação |
| --- | --- |
| CA-01 | Oito rotas e sitemap verificados no Chromium, com HTTP 200 nas rotas válidas e HTTP 404 e H1 no HTML dos dois fallbacks. |
| CA-02 | Seis painéis com idade, foto e link corretos. Setas movem o foco e Enter ativa a aba. O vermelho diminuiu nas cinco larguras. |
| CA-03 | Quatro estados do CTA, anel com 3 px de largura e 3 px de afastamento, toque para Matrículas e limite da foto conferidos. O CTA termina em y=957,73 a 768 × 1024. |
| CA-04 | Sobre, Localização e Equipe mantêm `#514744`. O alias `--accent` permanece em `#700c12` no tema claro e `#f3e7e8` no inverso. |
| CA-05 | Reflow a 320 px e devolução de foco do menu e do lightbox reproduzidos. Evidências de zero overflow, axe, zoom e Orca conferidas. |
| CA-06 | Dez capturas coincidem com as aprovadas em G2. Assets públicos, dependências e conteúdo preservados. O build isolado repetiu lint, formato, typecheck, auditoria estática e os 63 testes unitários. O pacote público coincide com o artefato de QA. [Checklist de preparação](../docs/RELEASE-SPEC-043-CANDIDATO.md) |

O revisor sugeriu incorporar à suíte de CI as verificações de espessura e afastamento do foco e de interação por toque. O reteste independente cobriu esses casos. A recomendação fica registrada para trabalho futuro. [Teste existente](../tests/e2e/design.spec.ts)

## Handoff — 2026-12-13 — TASK-046 e TASK-047

```yaml
task: [TASK-046, TASK-047]
spec: SPEC-043
from: Implementação e QA
to: Preparação de release
state: concluída
```

### Feito

- Candidato local disponível na porta 5219. Chromium confirmou CTA dourado, abertura vinho, corpo branco, seis abas e rota Equipe na prévia padrão.
- Aceite visual registrado e reteste de leitor de tela concluído com Orca 46.1 em X11.
- Parecer independente de código e design registrado, sem achado bloqueante. Build público identificado por manifesto e checklist de release preparado.
- G5 aprovado pelo responsável. SPEC-043 verificada e TASK-046 e TASK-047 concluídas.

### Não feito / pendente

- A release aguarda o SHA do candidato, CI e Quality correspondentes e a autorização de publicação.

### Decisões tomadas

| Decisão | Onde está registrada |
| --- | --- |
| Registrar os aceites humanos de design e código para o candidato local revisado | [Parecer G5](#parecer-g5) |
| Usar X11 em ambiente isolado para repetir o ensaio de leitor de tela | [Evidência CA-05](../docs/audits/audit-60-30-10/implementation-review/measurements/orca.txt) |

### Risco e decisões abertas

- O candidato ainda requer um SHA de release com CI e Quality. A promoção à `main` pode acionar a publicação automática.

### Próximo passo

Com autorização, registrar o commit do candidato em `develop` e vincular os resultados de CI e Quality ao SHA. [Checklist da SPEC-043](../docs/RELEASE-SPEC-043-CANDIDATO.md)

### Arquivos tocados

- REV-044, SPEC-043, TASK-046, TASK-047, PROJECT.md, CHANGELOG.md, knowledge/stack.md, evidência de implementação da auditoria cromática e checklist da release.

### Contexto mínimo para retomar

- Prévia padrão em [localhost:5219](http://localhost:5219/) e comparativos em [127.0.0.3:5219](http://127.0.0.3:5219/__revisao/).
- O artefato padrão usa o modo prototype. Os anúncios do Orca foram aferidos no candidato público.

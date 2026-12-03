# TASK-005 — Auditoria e refinamento do protótipo ACEFF

```yaml
id: TASK-005
title: Auditoria e refinamento do protótipo ACEFF
status: done
owner: EPMDEVTECH
spec: SPEC-002
profile: default
created: 2026-11-24
updated: 2026-12-03
```

## Objetivo

Executar a auditoria do briefing em três lotes revisáveis, com a mesma estrutura de páginas, os ativos de marca e fotografia existentes e a infraestrutura do MVP.

| Lote | Superfícies previstas | Verificação |
| --- | --- | --- |
| Identidade e acabamento | `src/styles/globals.css`, `index.html`, layout compartilhado e componentes de home, blog e campeonatos | CA-01 e CA-02 com comparação antes/depois |
| Conteúdo e engenharia | Componentes e Markdown afetados, rotas, metadados e geração SSG conforme achados confirmados | CA-03 a CA-07 com revisão editorial, browser, SEO e regressão dos fluxos |
| Automação e entrega | Suítes e validação de conteúdo, workflows existentes e documentação de design e auditoria | CA-08 e CA-09 com evidência local e parecer G5 |

## Definition of Ready

- [x] Escopo e aceite verificáveis na [SPEC-002](../specs/SPEC-002-auditoria-identidade-aceff.md).
- [x] [DISC-002](../specs/DISC-002-identidade-visual-aceff.md) e [DESIGN-002](../specs/DESIGN-002-refinamento-identidade-aceff.md) preparados para revisão.
- [x] Referência de marca, porta 5219 e caminhos de teste identificados.
- [x] Elessandro / EPMDEVTECH aprovou G1, G2 e G3 em 2026-11-24.

## Aceite e evidência

- [x] CA-01 e CA-02 · Paleta, estilos computados, CTA, fotografias, acabamento e comparação visual.
- [x] CA-03 · Revisão editorial, exemplos sinalizados, rascunhos preservados e auditoria estática.
- [x] CA-04 · Contraste, foco, teclado, Lighthouse e Orca nos fluxos críticos conferidos.
- [x] CA-05 e CA-06 · Quatro rotas em nove larguras, imagens locais, ausência de overflow, acesso direto, SSG, SEO e 404.
- [x] CA-07 · Com limitação aplicada diretamente no Chromium, o build de `1d8b6be` registrou mediana de LCP móvel de 1,564 s e 5 de 5 amostras abaixo de 2 s. O perfil simulado do Lighthouse no build isolado anterior permaneceu acima de 2 s. [Comparação e condições](../reviews/REV-004-identidade-visual-aceff.md#verificação-do-sha-enviado-para-develop)
- [x] CA-08 · CI e Quality passaram em `1d8b6be` na `develop`, incluindo os dois cenários Playwright e as suítes aplicáveis da galeria e do mural. O dry-run local do build desse SHA também passou. [Evidência](../reviews/REV-004-identidade-visual-aceff.md#verificação-do-sha-enviado-para-develop)
- [x] CA-09 · Design system, relatório e capturas comparativas registrados.

## Handoff — 2026-11-24 — TASK-005

- **Estado** · Refinamento aplicado na `develop` sobre `c18880f`. G1, G2 e G3 aprovados. G5 pendente.
- **Feito** · Bordô e vinho centralizados, CTAs tipográficos, revisão do texto público, resposta 404, derivada WebP do hero e regressões automatizadas. [Relatório](../docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md)
- **Pendências** · Verificação remota, parecer humano G5 e meta móvel de LCP. Confirmar institucionalmente slogan, categorias, vínculos e autorizações de publicação.
- **Próximo passo** · Acompanhar o critério de performance móvel e submeter o diff e as evidências à [REV-004](../reviews/REV-004-identidade-visual-aceff.md).
- **Arquivos tocados** · Conteúdo, CSS e componentes públicos, gerador SSG, testes, workflow CI, lockfile, ativo derivado e documentação rastreada no relatório.

## Parecer G5 de 2026-12-03

Aceite da implementação local de identidade no recorte apresentado. A TASK-005 segue em andamento com CA-07 e CA-08 em aberto, incluindo a meta móvel da auditoria e a execução remota. [Parecer G5](../reviews/REV-004-identidade-visual-aceff.md#aceite-de-2026-12-03).

## Handoff — 2026-12-03 — TASK-005

```yaml
task: TASK-005
spec: SPEC-002
from: Codex
to: EPMDEVTECH
state: parcial
```

### Feito

- Revalidado o LCP móvel do candidato público. O teste controlado comparou três versões e o build isolado com a derivada de 800 px ficou em 2,221 s de mediana.
- Confirmado CI e Quality verdes na `main` para versões que incluem o refinamento original. [REV-004](../reviews/REV-004-identidade-visual-aceff.md#revalidação-do-candidato-local-em-2026-12-03)
- Elessandro / EPMDEVTECH aprovou o G5 do ajuste local da fotografia. [Parecer do ajuste](../reviews/REV-004-identidade-visual-aceff.md#aceite-g5-do-ajuste-da-fotografia-em-2026-12-03)

### Pendências e riscos

- O CA-07 foi validado pela medição direta no Chromium. O Lighthouse simulado seguiu acima de 2 s e sinalizou a calibração de CPU. [Comparação dos métodos](../reviews/REV-004-identidade-visual-aceff.md#verificação-direta-do-ca-07-em-2026-12-03)
- CA-08 segue aberto para o SHA do candidato atualizado. A execução depende de autorização de integração e da confirmação de CI e Quality nesse SHA.

### Decisões e próximo passo

- O ajuste inclui a derivada de 800 px e alinha `sizes` a 1280 px. O cenário com redução de prioridade do JavaScript apresentou TBT mais alto e ficou no experimento. [CA-07 da SPEC-002](../specs/SPEC-002-auditoria-identidade-aceff.md#requisitos-e-critérios-de-aceite) · [Resultados](../reviews/REV-004-identidade-visual-aceff.md#experimento-com-a-fotografia-do-hero)
- Confirmar o SHA do candidato atualizado, repetir a medição direta no artefato gerado e conferir CI e Quality nesse SHA.

### Arquivos e contexto para retomar

- Hero, catálogo e gerador da foto, arte derivada, teste responsivo e documentação do projeto. Os logs do ajuste foram salvos em `.sdd/evidencias/desempenho-task-005/ajuste/`.
- O `dist` revisado em `127.0.0.4:5219` manteve o hash da regressão integrada. O build ajustado foi gerado em `/tmp/aceff-task005-build.tMhbwIEa`, e o Vite Preview foi usado na porta 5219. [QA integrado](../reviews/REV-033-regressao-integrada.md)

## Handoff de encerramento — 2026-12-03 — TASK-005

```yaml
task: TASK-005
spec: SPEC-002
from: Codex
to: EPMDEVTECH
state: concluída
```

- **Feito.** Elessandro / EPMDEVTECH autorizou o envio de `1d8b6be` para `develop`. CI e Quality passaram nesse SHA. O artefato recompilado passou no dry-run do Wrangler e registrou mediana de LCP móvel de 1,564 s na medição direta. [Evidência](../reviews/REV-004-identidade-visual-aceff.md#verificação-do-sha-enviado-para-develop)
- **Decisões e riscos.** O CA-07 usa a medição direta com os dois builds no mesmo perfil. O resultado acima de 2 s no Lighthouse simulado permanece registrado para acompanhamento do candidato.
- **Próximo passo.** A preparação da release segue o checklist próprio, que registra o SHA de `develop` e as verificações restantes para `main`. [Checklist](../docs/RELEASE-1.0.0-CANDIDATO.md)
- **Arquivos.** Estado da TASK, da SPEC e do projeto, revisão REV-004 e checklist do candidato.

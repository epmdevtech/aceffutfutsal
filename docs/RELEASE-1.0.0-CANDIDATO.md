# Checklist do candidato público Aceffut 1.0.0

```yaml
version_reference: 1.0.0
prepared: 2026-12-07
environment: production
local_base: a27de4d
candidate_sha: fc380ad9693825a204d3b7593caca3c9541a16c0
promoted_to_main: 2026-12-07
release_approver: Elessandro / EPMDEVTECH
status: promoted_pending_deploy
```

Este checklist trata do build público avaliado na TASK-035 e do trabalho necessário para identificar o candidato de release. O [checklist histórico](RELEASE-1.0.0.md) registra a preparação anterior para `6cf6cbe`. A versão de referência vem do `package.json`. [SPEC-033](../specs/SPEC-033-preparacao-candidato-release.md) · [TASK-036](../tasks/TASK-036-preparacao-candidato-release.md)

> **Promoção de 2026-12-07:** `develop` foi promovida a `main` por fast-forward de `a27de4d` para `fc380ad` (25 commits, TASK-037 a TASK-045). A produção no Worker permanece em `a27de4d` até a execução do deploy, que não faz parte desta promoção.

## 1. Referência técnica e evidências

| Campo | Registro |
| --- | --- |
| Checkout inspecionado | `develop` sobre `e825920a49a0f0270b6aef6050735bb36c34f710`, com alterações locais que incluem implementação, testes e documentos. O índice do Git estava vazio na inspeção. |
| Referências remotas na inspeção inicial | `origin/main` em `8a54f5f` e `origin/develop` em `2e04c9b`. O `HEAD` local tinha 7 e 9 commits adicionais, respectivamente. |
| Artefato público inspecionado | `dist/`, com 8 páginas e 8 URLs no sitemap, 12 fotos na galeria e três marcas de apoiadores. O resumo SHA-256 do manifesto de arquivos coincidiu com o da regressão integrada. |
| QA aplicável | 62 casos Vitest e 280 casos Playwright públicos aprovados. A matriz da prévia teve 293 casos aprovados e um timeout da galeria, que passou em reteste isolado. A REV-033 recebeu G5 para a regressão local. |
| Candidato aprovado nos workflows | `a27de4d` passou nas duas branches. [CI em `develop`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211126875) · [Quality em `develop`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211126898) · [CI em `main`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211986730) · [Quality em `main`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211986624) |
| Candidato promovido | `fc380ad` validado em `develop` com CI e Quality verdes. [CI em `develop`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47538025278) · [Quality em `develop`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47538025294) · Promovido a `main` por fast-forward em 2026-12-07; os workflows da `main` registram o mesmo SHA. |
| Artefato publicado no Worker | SHA `a27de4d`, resumo do `dist` `fbe7729f24d5587c46b04721190c436313ff7c484fc2fa73822366461b7d3812`, versão `d8f6cbfd-bb2e-48f5-aa84-bb57ffcd9b6e` com 100% do tráfego. [Validação](../tasks/TASK-020-publicacao-conteudo.md#publicação-e-verificação-final-em-2026-12-03) |

Evidências e método de verificação. [Inventário de `dist`](../.sdd/evidencias/preparacao-release/dist-inventario.json) · [Registro de ambiente](../.sdd/evidencias/regressao-final/ambiente.log) · [REV-033](../reviews/REV-033-regressao-integrada.md)

## 2. Recorte público proposto

A coluna de parecer identifica o aceite registrado para cada entrega. Elessandro / EPMDEVTECH aprovou o lote de 20 revisões G5 e as duas composições públicas em 2026-12-03. [Pareceres do candidato](../.sdd/28-pareceres-candidato-publico.md) · [SPECs, TASKs e revisões](../PROJECT.md#5-artefatos-ativos)

| Rota ou superfície | Conteúdo do `dist` | Rastreabilidade e parecer |
| --- | --- | --- |
| `/` e navegação global | Hero, faixa institucional, acesso a Matrículas e Sobre e bloco com a notícia publicada | G5 registrado para Hero (SPEC-009 / TASK-012 / REV-011), navegação por páginas (SPEC-019 / TASK-022 / REV-020) e destinos editoriais (SPEC-031 / TASK-034 / REV-032). A Aceffut confirmou para publicação a foto em destaque, a faixa de 5 a 17 anos e as seis categorias do Sub-07 ao Sub-17. |
| `/sobre` | Idealizadores, fotos institucionais, três marcos históricos e pilares | G5 registrado para Sobre (SPEC-010 / TASK-013 / REV-012), história (SPEC-020 / TASK-023 / REV-021) e pilares (SPEC-021 / TASK-024 / REV-022). As três fotos e os três marcos têm autorização pública registrada. |
| `/formacao` | Metodologia, jornada de formação esportiva e consulta de categoria | G5 registrado para Formação (SPEC-008 / TASK-011 / REV-010) e Metodologia (SPEC-011 / TASK-014 / REV-013). As seis fotos de Formação têm autorização de uso registrada. |
| `/galeria` | Acervo público de 12 fotos, filtros e ampliação | G5 registrado para a composição pública (SPEC-005 / TASK-008 / REV-007) e galeria responsiva (SPEC-015 / TASK-018 / REV-017). A TASK-020 confirmou as 12 fotos autorizadas na versão publicada no Worker. |
| `/noticias` e `/noticias/metodologia-iniciacao-ao-rendimento` | Listagem e uma matéria de formação esportiva | SPEC-001 / TASK-001 / REV-001 e REV-003 registram a entrega de base. G5 registrado para a regra editorial (SPEC-025 / TASK-028 / REV-026) e para a origem canônica (SPEC-030 / TASK-033 / REV-031). |
| `/apoiadores` | Vertys Solar Group, Primato Cooperativa Agroindustrial e Omegasat Tecnologia e Segurança, com acesso a Matrículas | G5 registrado para a composição pública (SPEC-004 / TASK-007 / REV-006). SPEC-017 / TASK-020 registra autorização para as três artes. As confirmações institucionais de vínculo e variante seguem registradas no projeto. |
| `/matriculas` | Jornada por categoria, mensagem copiável, Instagram, polos e FAQ | G5 registrado para a jornada (SPEC-023 / TASK-026 / REV-024), a seção de interesse (SPEC-012 / TASK-015 / REV-014) e os polos (SPEC-013 / TASK-016 / REV-015). O canal entregue aponta ao Instagram da instituição. Confirmar a atualidade dos dados de atendimento incluídos. |
| Metadados, sitemap e 404 | Canonical nas oito páginas, `robots.txt` com sitemap e 404 com `noindex, follow` | SPEC-030 / TASK-033 / REV-031 e SPEC-032 / TASK-035 / REV-033 têm G5 local. SPEC-014 / TASK-017 / REV-016 registra o aceite dos ajustes gerais e da retirada de Competições. |

O recorte local também recebeu G5 para identidade visual (SPEC-002 / TASK-005 / REV-004), enquadramento fotográfico (SPEC-006 / TASK-009 / REV-008) e restauração visual (SPEC-007 / TASK-010 / REV-009). O ajuste posterior da foto de destaque recebeu G5. A TASK-005 foi concluída com o CA-07 medido no build de `1d8b6be` e o CA-08 verificado no GitHub Actions para o mesmo SHA. [REV-004](../reviews/REV-004-identidade-visual-aceff.md#verificação-do-sha-enviado-para-develop) · [TASK-005](../tasks/TASK-005-auditoria-identidade-aceff.md)

## 3. Conteúdo reservado à prévia e regras compartilhadas

As verificações de ausência conferem o pacote público. As regras de disponibilidade que influenciam o público entram no levantamento de G5 do candidato.

| Conteúdo reservado | Verificação pública | Regra e revisão |
| --- | --- | --- |
| Equipe demonstrativa | `/equipe` devolve 404 no teste HTTP local. Os dez retratos demonstrativos ficam ausentes de `dist`. | G5 registrado em SPEC-018 / TASK-021 / REV-019. A SPEC-018 substituiu a autorização pública de perfis fictícios da SPEC-017. |
| Indicadores em revisão | A seção de indicadores fica ausente de `/sobre`. | G5 registrado em SPEC-022 / TASK-025 / REV-023. |
| Conquistas e duas matérias esportivas | `/conquistas` e as duas URLs de artigos em revisão devolvem 404 no teste local. Os artigos ficam ausentes do HTML, do JavaScript e do sitemap públicos. | G5 registrado em SPEC-024 / TASK-027 / REV-025 e SPEC-025 / TASK-028 / REV-026. |
| Trajetórias, Projetos sociais e Transparência | As três rotas devolvem 404 no teste local e ficam fora dos atalhos públicos. | G5 registrado em SPEC-026 / TASK-029 / REV-027, SPEC-027 / TASK-030 / REV-028 e SPEC-029 / TASK-032 / REV-030. |
| Orientação de patrocínio da prévia | O bloco `#patrocinio` fica ausente de `/apoiadores`. O acesso público a Matrículas consta da composição atual. | G5 registrado em SPEC-028 / TASK-031 / REV-029. A confirmação do canal comercial para publicação segue em aberto. |

## 4. Checklist antes da publicação

- [x] Identificar as rotas, as regras de visibilidade e as evidências do build já avaliado. [REV-033](../reviews/REV-033-regressao-integrada.md)
- [x] Revisar e aprovar a preparação documental do candidato. [REV-034](../reviews/REV-034-preparacao-candidato-release.md#parecer-g5)
- [x] Registrar os 20 pareceres G5 do lote e os aceites das composições públicas de Galeria e Apoiadores. [Pareceres registrados](../.sdd/28-pareceres-candidato-publico.md)
- [x] Registrar o CA-08 da TASK-005 com CI e Quality aprovados para o candidato em `develop`. [REV-004](../reviews/REV-004-identidade-visual-aceff.md#verificação-do-sha-enviado-para-develop)
- [x] Verificar a galeria, as marcas e a ausência dos retratos demonstrativos na versão publicada no Worker. [TASK-020](../tasks/TASK-020-publicacao-conteudo.md#publicação-e-verificação-final-em-2026-12-03)
- [x] Registrar a autorização da Aceffut para uso público da foto da Home e das três fotos de Sobre. [REV-011](../reviews/REV-011-hero-navegacao.md) · [REV-012](../reviews/REV-012-sobre-aceff.md)
- [x] Confirmar o atendimento de 5 a 17 anos e as seis categorias de formação exibidas na Home. [REV-011](../reviews/REV-011-hero-navegacao.md)
- [x] Registrar a licença MIT definida por Elessandro / EPMDEVTECH em 2026-12-03 para o código-fonte e a documentação de autoria da EPMDEVTECH. [LICENSE](../LICENSE) · [Escopo da licença](../README.md#licença)
- [ ] Confirmar as demais pendências institucionais do recorte público. [PROJECT.md](../PROJECT.md#9-riscos-e-pendências)
- [ ] Registrar a decisão sobre o timeout da prévia. O build publicado de `a27de4d` teve LCP móvel mediano de 1,520 s e 5 de 5 amostras abaixo de 2 s com limitação aplicada pelo Chromium. [REV-033](../reviews/REV-033-regressao-integrada.md#desempenho-móvel) · [Dados da release](../.sdd/evidencias/task-020-release/cdp.jsonl)
- [x] Identificar o SHA em `main` e confirmar build público, CI e Quality verdes para esse SHA. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211986730) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211986624)
- [ ] Conferir no candidato final o conteúdo autorizado, os arquivos que entram no artefato, o recorte editorial e a ausência de segredos e dados reais de teste. [Modelo de checklist](../templates/release-check.md)
- [ ] Confirmar a versão de referência `1.0.0`, atualizar o `CHANGELOG.md` com o recorte aprovado e registrar a tag que corresponde ao SHA de release. [CHANGELOG](../CHANGELOG.md)
- [ ] Configurar o ambiente GitHub `production`, o revisor e os secrets de Cloudflare para o workflow de deploy. A publicação de `a27de4d` foi autorizada pelo Wrangler. O domínio canônico ainda aponta para a Vercel. [Workflow de deploy](../.github/workflows/deploy.yml) · [Verificação pública](../tasks/TASK-020-publicacao-conteudo.md#publicação-e-verificação-final-em-2026-12-03)
- [x] Registrar a referência anterior e o plano de rollback do Worker. [Plano operacional](../.sdd/evidencias/task-020-release/plano-de-rollback.md)
- [ ] Registrar o aceite humano G6 e resolver o redirecionamento de `/sobre` no domínio canônico. [Quality gates](../standards/quality-gates.md#8-g6--release)

O guia de operação ainda apresenta `VITE_WHATSAPP_NUMBER` como opção da jornada de Matrículas. A configuração é legada na base de conhecimento e a jornada inspecionada em `dist` usa o Instagram. A conciliação é uma pendência documental. [Guia atual](DEPLOYMENT.md#ambiente-local) · [Stack](../knowledge/stack.md) · [SPEC-023](../specs/SPEC-023-jornada-matriculas.md)

### Confirmação institucional das fotos do candidato

| Superfície | Fotografias autorizadas para uso público | Registro |
| --- | --- | --- |
| Hero em `/` | Foto da premiação `hero-champion.webp` e sua variante móvel `hero-champion-640.webp`. | [REV-011](../reviews/REV-011-hero-navegacao.md) |
| Sobre em `/sobre` | `idealizadores.webp`, `familia-aceffut.webp` e `treino-quadra.webp`, incluindo os derivados responsivos. | [REV-012](../reviews/REV-012-sobre-aceff.md) |

Elessandro / EPMDEVTECH confirmou em conversa a autorização institucional em 2026-12-03. Os usos e variantes atuais estão no [catálogo fotográfico](../src/data/photo-frames.ts).

## 5. Verificação do artefato e da publicação

No SHA escolhido, usar Node 22 e pnpm 10.33.0. Conferir instalação congelada, validação de conteúdo, auditoria, lint, formato, TypeScript, Vitest, `pnpm build` e Playwright conforme a configuração de Quality. Validar a saída `dist` antes da operação. A configuração do Wrangler serve o diretório `dist`, remove a barra final das rotas internas e usa `404-page`. [Configuração](../wrangler.jsonc) · [CI](../.github/workflows/ci.yml) · [Quality](../.github/workflows/quality.yml)

| Cenário pós-publicação | Resultado esperado |
| --- | --- |
| `/`, `/sobre`, `/formacao`, `/galeria`, `/apoiadores` e `/matriculas` | HTTP 200 no domínio confirmado. Menu e CTAs levam às páginas previstas. Conferir a galeria e os três logotipos autorizados. |
| Formação → Matrículas | A categoria selecionada chega pela URL, a mensagem está disponível para copiar e o CTA abre o perfil institucional no Instagram. Conferir polos e FAQ. |
| `/noticias` e `/noticias/metodologia-iniciacao-ao-rendimento` | HTTP 200, conteúdo pré-renderizado, canonical, Open Graph e imagem pública. O compartilhamento usa a origem pública confirmada. |
| `/sitemap.xml`, `/robots.txt` e URL inexistente | O sitemap reflete as oito rotas do recorte validado, `robots.txt` aponta para ele e a página ausente retorna HTTP 404 com `noindex, follow` e links de recuperação. |
| URLs reservadas e rota histórica | Equipe, Conquistas, Trajetórias, Projetos sociais, Transparência, as duas matérias em revisão e `/campeonatos` retornam 404 para o recorte proposto. Conferir a ausência de retratos fictícios e dos atalhos reservados no público. |
| Observabilidade | Registrar a data e hora, o responsável, a URL, o SHA, a tag, o resultado por cenário e os erros de aplicação ou assets encontrados nos logs. |

## 6. Rollback e aceite

Se uma rota essencial falhar, Matrículas perder o canal de contato, material reservado aparecer ou o canonical apontar ao destino errado, o responsável operacional deve restaurar o deployment previamente registrado do Worker. Na primeira publicação, o plano deve indicar o destino anterior da associação de domínio ou do DNS. Após a restauração, repetir as checagens de domínio, Home, Matrículas, canonical e 404 e registrar o motivo e os horários.

| Campo | Estado |
| --- | --- |
| Aprovador de release | Elessandro / EPMDEVTECH, conforme `PROJECT.md` |
| Responsável pela execução e pelo rollback | Operador do Wrangler sob autorização de Elessandro / EPMDEVTECH. [Plano operacional](../.sdd/evidencias/task-020-release/plano-de-rollback.md) |
| Deployment anterior, configuração anterior do domínio e tempo alvo de restauração | Deployment anterior `102ab8f2-471e-41ef-abce-a298eda86ea8`, versão `4e416d94-a2ed-4635-836c-774298af014d`. O CNAME aponta para `4e76427ea895ee7d.vercel-dns-017.com.`. Objetivo operacional de restaurar o Worker em até 15 minutos após confirmar a regressão. [Plano operacional](../.sdd/evidencias/task-020-release/plano-de-rollback.md) |
| SHA, tag e URL | SHA de código `fc380ad` em `main`, tag `v1.0.0` e [Worker público ativo](https://aceffutfutsal.elessandrodev.workers.dev/) ainda servindo `a27de4d` até o deploy. |
| Autorização e verificação pós-publicação | Elessandro / EPMDEVTECH autorizou a publicação pelo Wrangler. Verificação da TASK-020 concluída. Aceite humano G6 pendente. [Evidências](../tasks/TASK-020-publicacao-conteudo.md#publicação-e-verificação-final-em-2026-12-03) |

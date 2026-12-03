# PROJECT.md — Estado Canônico do Projeto

> **Este arquivo é a fonte canônica do estado atual do projeto.**
> Ele deve refletir o que existe de fato no repositório — não intenções, não planos.
> Atualizações exigem evidência (link de PR, commit, ADR ou evidência de QA).
>
> Regra: divergência entre este arquivo, a SPEC aprovada e o código/QA é **defeito**,
> **mudança de escopo** ou **dívida documental** — nunca resolvida em silêncio.

| Campo | Valor |
| --- | --- |
| Projeto | `aceffutfutsal` |
| Workspace | `EPMDEVTECH_Clientes` |
| Repositório | <https://github.com/epmdevtech/aceffutfutsal> |
| Owner | EPMDEVTECH |
| Perfil de rigor | `default` (ver [`profiles/default.md`](profiles/default.md)) |
| Status | `desenvolvimento` |
| Versão do framework | `0.1.0` |
| Última atualização | `2026-12-02` |

---

## 1. Identidade e Objetivo

**Nome:** Aceffut

**Objetivo do produto:** Site institucional profissional e blog estático para a **Aceffut** (Toledo – PR), apresentando suas atividades de formação esportiva, categorias, atletas, comissão técnica, conquistas, apoiadores, galeria de fotos reais e canal de interesse em matrículas via Instagram, com fluxo editorial semanal via Markdown e publicação estática na Cloudflare.

**Stakeholders conhecidos:**

| Papel | Nome / Canal | Status |
| --- | --- | --- |
| Cliente | Aceffut (@aceffutfutsal) | contato comercial inicial |
| Responsável técnico | EPMDEVTECH | confirmado |
| Aprovador de SPEC | Elessandro / EPMDEVTECH | confirmado |
| Aprovador de Design | Elessandro / EPMDEVTECH | confirmado |
| Aprovador de Release | Elessandro / EPMDEVTECH | confirmado |

---

## 2. Escopo Atual

| Item | Estado |
| --- | --- |
| Escopo do produto | Portal institucional com Home compacta, páginas temáticas, blog estático em Markdown, galeria interativa e interesse em matrícula via Instagram |
| Escopo da release atual | MVP institucional completo, testado, conteinerizado e automatizado via CI/CD |
| Fora de escopo | CMS administrativo, banco de dados, login de alunos, pagamentos/mensalidades |

---

## 3. Stack e Arquitetura

| Camada | Decisão | Evidência |
| --- | --- | --- |
| Linguagem | TypeScript 5.7+ (strict mode) | [`ADR-0002`](adr/0002-stack-frontend-ssg.md) |
| Framework de aplicação | React 19 + Vite 6 | [`ADR-0002`](adr/0002-stack-frontend-ssg.md) |
| Estilização | Tailwind CSS 4 + Lucide React, com transições CSS no trabalho local da TASK-005 | [`ADR-0002`](adr/0002-stack-frontend-ssg.md) · [TASK-005](tasks/TASK-005-auditoria-identidade-aceff.md) |
| Conteúdo / Blog | Markdown estático com Frontmatter e Zod | [`ADR-0002`](adr/0002-stack-frontend-ssg.md) |
| SSG / Prerendering | Script de build gerando HTML estático por rota | [`ADR-0002`](adr/0002-stack-frontend-ssg.md) |
| Testes | Vitest + React Testing Library + Playwright E2E | [`standards/testing.md`](standards/testing.md) |
| Infraestrutura / deploy | Cloudflare Workers + Static Assets + Wrangler | [`ADR-0002`](adr/0002-stack-frontend-ssg.md) |
| Containerização | Docker + Docker Compose (web, e2e, preview) | [`ADR-0002`](adr/0002-stack-frontend-ssg.md) |
| Automação CI/CD | GitHub Actions (`ci.yml`, `quality.yml`, `deploy.yml`) | [`.github/workflows/`](.github/workflows/) |
| Porta Local | `5219` estrita | `PORTS.md` |

---

## 4. Estrutura de Pastas (estado atual)

```
.
├── .github/workflows/
├── adr/
├── agents/
├── docs/
├── knowledge/
├── profiles/
├── public/
│   └── images/
├── reviews/
├── scripts/
├── specs/
├── src/
├── standards/
├── tasks/
├── templates/
├── tests/
└── workflows/
```

A implementação de base está publicada nas branches `develop` e `main` no commit `c86fc31`, com CI e Quality verdes na `main`. O candidato local `6cf6cbe` da `develop` reúne as correções das TASK-002, TASK-003 e TASK-004, com G5 aprovado. A preparação do lançamento está registrada no [checklist de release](docs/RELEASE-1.0.0.md).

---

## 5. Artefatos Ativos

### 5.1 Specs

| ID | Título | Status | Aprovada por | Data |
| --- | --- | --- | --- | --- |
| [SPEC-001](specs/SPEC-001-site-institucional.md) | Site Institucional e Blog Estático Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-11-23 |
| [SPEC-002](specs/SPEC-002-auditoria-identidade-aceff.md) | Auditoria transversal e refinamento Aceffut | `implemented` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-003](specs/SPEC-003-mural-apoiadores.md) | Mural institucional de apoiadores | `superseded` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-004](specs/SPEC-004-vitrine-de-apoiadores.md) | Refatoração visual do mural da Aceffut | `implemented` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-005](specs/SPEC-005-galeria-editorial.md) | Consolidação da galeria editorial esportiva | `implemented` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-006](specs/SPEC-006-enquadramento-fotografico.md) | Enquadramento fotográfico responsivo | `implemented` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-007](specs/SPEC-007-restauracao-visual-aceff.md) | Restauração da direção de arte da Aceffut | `implemented` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-008](specs/SPEC-008-jornada-formacao.md) | Jornada interativa de formação esportiva | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-009](specs/SPEC-009-hero-navegacao.md) | Hero e navegação institucional | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-010](specs/SPEC-010-sobre-aceff.md) | Refatoração editorial da seção Sobre a Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-011](specs/SPEC-011-metodologia.md) | Refatoração editorial de Como se aprende futsal | `approved` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-012](specs/SPEC-012-matricula.md) | Refatoração de Interesse em matrícula | `approved` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-013](specs/SPEC-013-localizacao.md) | Refatoração de Onde fica a Aceffut | `approved` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-014](specs/SPEC-014-acabamentos.md) | Brasão, navegação, créditos e retorno ao topo | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-015](specs/SPEC-015-galeria-completa.md) | Masonry da galeria completa | `approved` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-016](specs/SPEC-016-equipe-identidade.md) | Equipe Aceffut e padronização institucional | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-017](specs/SPEC-017-publicacao-conteudo.md) | Publicação de conteúdo autorizado | `approved` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-018](specs/SPEC-018-publicacao-equipe.md) | Publicação da equipe oficial | `approved` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-019](specs/SPEC-019-navegacao-por-paginas.md) | Navegação por páginas e Home compacta | `approved` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-020](specs/SPEC-020-historia-institucional.md) | História institucional da Aceffut | `approved` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-021](specs/SPEC-021-pilares-institucionais.md) | Pilares institucionais da Aceffut | `approved` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-022](specs/SPEC-022-indicadores-institucionais.md) | Indicadores institucionais da Aceffut | `approved` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-023](specs/SPEC-023-jornada-matriculas.md) | Jornada de Matrículas | `approved` | Elessandro / EPMDEVTECH | 2026-12-02 |

O [DESIGN-001](specs/DESIGN-001-site-institucional.md) documenta a base do MVP. O [DESIGN-002](specs/DESIGN-002-refinamento-identidade-aceff.md) tem G2 aprovado para o refinamento da TASK-005. O [DESIGN-009](specs/DESIGN-009-hero-navegacao.md) registra a referência visual aprovada para cabeçalho e Hero.

### 5.2 Tarefas

| ID | Spec | Título | Status |
| --- | --- | --- | --- |
| [TASK-001](tasks/TASK-001-desenvolvimento-site-aceff.md) | SPEC-001 | Desenvolvimento do Site Institucional e Blog Estático Aceffut | `done` |
| [TASK-002](tasks/TASK-002-qa-desempenho-acessibilidade.md) | SPEC-001 | Corrigir desempenho móvel e acessibilidade da home | `done` |
| [TASK-003](tasks/TASK-003-wrangler-assets-estaticos.md) | SPEC-001 | Corrigir configuração de assets estáticos no Wrangler | `done` |
| [TASK-004](tasks/TASK-004-cobertura-schemas-zod.md) | SPEC-001 | Completar a cobertura unitária dos schemas Zod | `done` |
| [TASK-005](tasks/TASK-005-auditoria-identidade-aceff.md) | SPEC-002 | Auditoria e refinamento do protótipo Aceffut | `in-progress` |
| [TASK-006](tasks/TASK-006-mural-apoiadores.md) | SPEC-003 | Mural de apoiadores e patrocinadores | `done` |
| [TASK-007](tasks/TASK-007-vitrine-de-apoiadores.md) | SPEC-004 | Refatoração da vitrine de apoiadores | `in-progress` |
| [TASK-008](tasks/TASK-008-galeria-editorial.md) | SPEC-005 | Auditoria e refatoração da galeria editorial | `in-progress` |
| [TASK-009](tasks/TASK-009-enquadramento-fotografico.md) | SPEC-006 | Enquadramento fotográfico responsivo | `in-progress` |
| [TASK-010](tasks/TASK-010-restauracao-visual-aceff.md) | SPEC-007 | Restauração da direção de arte e prévia combinada | `in-progress` |
| [TASK-011](tasks/TASK-011-jornada-formacao.md) | SPEC-008 | Jornada de formação esportiva e consulta por categoria | `done` |
| [TASK-012](tasks/TASK-012-hero-navegacao.md) | SPEC-009 | Hero e navegação institucional | `done` |
| [TASK-013](tasks/TASK-013-sobre-aceff.md) | SPEC-010 | Sobre a Aceffut e idealizadores | `done` |
| [TASK-014](tasks/TASK-014-metodologia.md) | SPEC-011 | Como se aprende futsal | `in-progress` |
| [TASK-015](tasks/TASK-015-matricula.md) | SPEC-012 | Interesse em matrícula | `in-progress` |
| [TASK-016](tasks/TASK-016-localizacao.md) | SPEC-013 | Onde fica a Aceffut | `in-progress` |
| [TASK-017](tasks/TASK-017-acabamentos.md) | SPEC-014 | Quatro ajustes pontuais na Aceffut | `done` |
| [TASK-018](tasks/TASK-018-galeria-completa.md) | SPEC-015 | Galeria completa | `in-progress` |
| [TASK-019](tasks/TASK-019-equipe-identidade.md) | SPEC-016 | Equipe Aceffut e nome institucional | `done` |
| [TASK-020](tasks/TASK-020-publicacao-conteudo.md) | SPEC-017 | Publicar galeria, marcas e Equipe demonstrativa | `in-progress` |
| [TASK-021](tasks/TASK-021-publicacao-equipe.md) | SPEC-018 | Restringir perfis demonstrativos à prévia | `in-progress` |
| [TASK-022](tasks/TASK-022-navegacao-por-paginas.md) | SPEC-019 | Navegação por páginas e Home compacta | `in-progress` |
| [TASK-023](tasks/TASK-023-historia-institucional.md) | SPEC-020 | História institucional em Sobre | `in-progress` |
| [TASK-024](tasks/TASK-024-pilares-institucionais.md) | SPEC-021 | Pilares institucionais em Sobre | `in-progress` |
| [TASK-025](tasks/TASK-025-indicadores-institucionais.md) | SPEC-022 | Indicadores institucionais em Sobre | `in-progress` |
| [TASK-026](tasks/TASK-026-jornada-matriculas.md) | SPEC-023 | Jornada de Matrículas | `in-progress` |

### 5.3 ADRs

| ID | Título | Status | Data |
| --- | --- | --- | --- |
| [ADR-0001](adr/0001-adotar-universal-sdd.md) | Adotar o Universal SDD como processo de desenvolvimento | `accepted` | 2026-11-23 |
| [ADR-0002](adr/0002-stack-frontend-ssg.md) | Stack Front-end, SSG e Deploy na Cloudflare | `accepted` | 2026-11-23 |
| [ADR-0003](adr/0003-mapa-dos-polos.md) | Cartografia interativa dos polos da Aceffut | proposta | 2026-11-25 |

### 5.4 Reviews

| ID | Alvo | Tipo | Resultado |
| --- | --- | --- | --- |
| [REV-001](reviews/REV-001-site-institucional.md) | TASK-001, TASK-002 / SPEC-001 | design + código | aprovado para `2429b3a` |
| [REV-002](reviews/REV-002-wrangler-assets-estaticos.md) | TASK-003 / SPEC-001 | código | aprovado para `7167fbb` |
| [REV-003](reviews/REV-003-cobertura-schemas-zod.md) | TASK-004 / SPEC-001 | código | aprovado para `6cf6cbe` |
| [REV-004](reviews/REV-004-identidade-visual-aceff.md) | TASK-005 / SPEC-002 | design + código | pendente |
| [REV-005](reviews/REV-005-mural-apoiadores.md) | TASK-006 / SPEC-003 | design + código | aprovado |
| [REV-006](reviews/REV-006-vitrine-de-apoiadores.md) | TASK-007 / SPEC-004 | design + código | aprovado para a composição demonstrada |
| [REV-007](reviews/REV-007-galeria-editorial.md) | TASK-008 / SPEC-005 | design + código | aprovado para a composição demonstrada |
| [REV-008](reviews/REV-008-enquadramento-fotografico.md) | TASK-009 / SPEC-006 | design + código | pendente |
| [REV-009](reviews/REV-009-restauracao-visual-aceff.md) | TASK-010 / SPEC-007 | design + código | pendente |
| [REV-010](reviews/REV-010-jornada-formacao.md) | TASK-011 / SPEC-008 | design + código | aprovado |
| [REV-011](reviews/REV-011-hero-navegacao.md) | TASK-012 / SPEC-009 | design + código | aprovado para a entrega local |
| [REV-012](reviews/REV-012-sobre-aceff.md) | TASK-013 / SPEC-010 | design + código | aprovado para `b374c59` |
| [REV-013](reviews/REV-013-metodologia.md) | TASK-014 / SPEC-011 | design + código | pendente |
| [REV-014](reviews/REV-014-matricula.md) | TASK-015 / SPEC-012 | design + código | pendente |
| [REV-015](reviews/REV-015-localizacao.md) | TASK-016 / SPEC-013 | design + código | pendente |
| [REV-016](reviews/REV-016-acabamentos.md) | TASK-017 / SPEC-014 | design + código | aprovado para a entrega local |
| [REV-017](reviews/REV-017-galeria-completa.md) | TASK-018 / SPEC-015 | design + código | pendente |
| [REV-018](reviews/REV-018-equipe-identidade.md) | TASK-019 / SPEC-016 | design + código | aprovado |
| [REV-019](reviews/REV-019-publicacao-equipe.md) | TASK-021 / SPEC-018 | design + código | QA validado, G5 pendente |
| [REV-020](reviews/REV-020-navegacao-por-paginas.md) | TASK-022 / SPEC-019 | design + código | G5 pendente |
| [REV-021](reviews/REV-021-historia-institucional.md) | TASK-023 / SPEC-020 | design + código | G5 pendente |
| [REV-022](reviews/REV-022-pilares-institucionais.md) | TASK-024 / SPEC-021 | design + código | G5 pendente |
| [REV-023](reviews/REV-023-indicadores-institucionais.md) | TASK-025 / SPEC-022 | design + código | G5 pendente |
| [REV-024](reviews/REV-024-jornada-matriculas.md) | TASK-026 / SPEC-023 | design + código | G5 pendente |

---

## 6. Quality Gates Ativos

| Gate | Obrigatório | Observação |
| --- | --- | --- |
| G1 — Discovery | sim, para interfaces | ver [`standards/ux-ui.md`](standards/ux-ui.md) |
| G2 — Design | sim, para interfaces | inclui acessibilidade |
| G3 — SPEC aprovada | **sempre** | aprovação humana registrada |
| G4 — QA | sim | evidências anexadas |
| G5 — Review | sim | design + código |
| G6 — Release | sim | checklist de release |

Critérios detalhados em [`standards/quality-gates.md`](standards/quality-gates.md).

---

## 7. Base de Conhecimento

| Documento | Estado |
| --- | --- |
| [`knowledge/README.md`](knowledge/README.md) | criado (índice) |
| [`knowledge/stack.md`](knowledge/stack.md) | stack, comandos e ambientes |
| [`knowledge/domain.md`](knowledge/domain.md) | vazio — aguarda discovery |
| [`knowledge/conventions.md`](knowledge/conventions.md) | vazio — aguarda definição da stack |

---

## 8. Ambientes

| Ambiente | URL | Status |
| --- | --- | --- |
| Local | `http://localhost:5219` | Porta estrita para Vite ou Docker. Domínio Caddy registrado |
| Prévia de revisão | `http://127.0.0.1:5219` | Build combinado em loopback. [Como executar](docs/DEPLOYMENT.md#prévia-combinada) |
| Staging | a definir | — |
| Produção | a definir | — |

---

## 9. Riscos e Pendências

| # | Descrição | Impacto | Ação | Dono | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Canal de interesse em matrícula dependia do número oficial de WhatsApp | Médio | A seção passou a encaminhar ao Instagram oficial. [SPEC-012](specs/SPEC-012-matricula.md) | EPMDEVTECH | resolvido |
| 2 | Matérias sobre campeonatos e títulos em revisão editorial | Médio | Validar fatos e citações com a instituição antes de publicar | EPMDEVTECH | aberto |
| 3 | Critérios de aprovação de SPEC não acordados | Médio | Definir aprovadores | EPMDEVTECH | resolvido |
| 4 | Licença não definida | Baixo | Definir antes de release pública | EPMDEVTECH | aberto |
| 5 | Variação de desempenho móvel e desvios de acessibilidade na home | Alto | Correções validadas localmente e aprovadas no G5 | EPMDEVTECH | resolvido |
| 6 | Wrangler rejeita o binding no Worker só de assets | Alto | Correção validada com dry-run e aprovada no G5 | EPMDEVTECH | resolvido |
| 7 | Cobertura unitária incompleta no CA-03 | Médio | Cobertura validada localmente e aprovada na REV-003 | EPMDEVTECH | resolvido |
| 8 | LCP móvel simulado de 2,98 s no refinamento da TASK-005 | Alto | Verificar a meta de 2 s antes do aceite G5. [Relatório](docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md) | EPMDEVTECH | aberto |
| 9 | A vitrine de apoiadores depende das artes e autorizações institucionais | Médio | Confirmar vínculos, grafias, variantes e permissões. [Inventário](docs/audits/SPONSORS_VISUAL_REFACTOR.md) | Aceffut / EPMDEVTECH | aberto |
| 10 | A publicação da galeria dependia da autorização das fotos | Médio | Autorização concedida para as 12 fotos na SPEC-017. [Inventário](docs/audits/GALLERY_EDITORIAL_REFACTOR.md) | Aceffut / EPMDEVTECH | resolvido |
| 11 | O Hero aguarda confirmação dos dados institucionais e da autorização da fotografia em destaque | Médio | Confirmar com a Aceffut antes de publicar. [REV-011](reviews/REV-011-hero-navegacao.md) | Aceffut / EPMDEVTECH | aberto |
| 12 | A composição de Sobre aguarda confirmação dos direitos de uso das três fotos | Médio | Confirmar com a Aceffut antes de publicar, incluindo os registros com menores. [REV-012](reviews/REV-012-sobre-aceff.md) | Aceffut / EPMDEVTECH | aberto |
| 13 | A seção pública de equipe depende de perfis e retratos oficiais autorizados | Médio | Validar o catálogo com a diretoria. A demonstração está restrita à prévia combinada. | Aceffut / EPMDEVTECH | aberto |

---

## 10. Convenções do Repositório

- Idioma da documentação: **português (pt-BR)**.
- Idioma de código e identificadores: **inglês** (a confirmar na definição da stack).
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).
- Branch principal: `main`.
- Toda mudança entra por SPEC + TASK (ver [`AGENTS.md`](AGENTS.md)).

---

## 11. Histórico de Atualizações

| Data | Mudança | Evidência |
| --- | --- | --- |
| 2026-11-23 | Criação do estado inicial do projeto e adoção do Universal SDD | commit `bc0ea47` / ADR-0001 |
| 2026-11-23 | Início do desenvolvimento: aprovação de DISC-001, ADR-0002, SPEC-001 e TASK-001 na branch `develop` | SPEC-001 / TASK-001 |
| 2026-11-23 | Aprovação do G2, QA local e contêiner web disponível | DESIGN-001 / TASK-001 / REV-001 |
| 2026-11-23 | Integração em `main` e validação no GitHub Actions | [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45304575512) e [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45304575551) |
| 2026-11-23 | Auditoria do build e abertura da TASK-002 para os achados de QA | REV-001 / TASK-002 |
| 2026-11-23 | Correções da TASK-002 verificadas no build local e nas duas suítes de matrícula | REV-001 / TASK-002 |
| 2026-11-23 | Validação com Orca concluída após ajustes no anúncio da galeria e no foco da matrícula | REV-001 / TASK-002 |
| 2026-11-23 | Aprovação do G5 para `2429b3a` e conclusão da TASK-002 | REV-001 / TASK-002 |
| 2026-11-23 | Preparação da release 1.0.0 e registro de bloqueio no dry-run do Wrangler | Checklist de release / TASK-003 |
| 2026-11-23 | Correção do binding de assets verificada com o Wrangler | TASK-003 / Checklist de release |
| 2026-11-23 | Aprovação do G5 para `7167fbb` e conclusão da TASK-003 | REV-002 / Checklist de release |
| 2026-11-23 | Aceite dos controles nativos e registro da lacuna de cobertura do CA-03 | TASK-001 / TASK-004 |
| 2026-11-23 | Cobertura unitária do CA-03 validada com 40 testes | TASK-004 / REV-003 |
| 2026-11-24 | Aprovação do G5 para `6cf6cbe`, conclusão das TASK-001 e TASK-004 e verificação da SPEC-001 | REV-003 / Checklist de release |
| 2026-11-24 | Diagnóstico visual e técnico da TASK-005 e aprovação humana dos gates G1, G2 e G3 | [Relatório de auditoria](docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md) |
| 2026-11-24 | Abertura da TASK-006 com inventário e proposta do mural para revisão | [Inventário interno](docs/audits/SPONSOR_LOGO_WALL.md) |
| 2026-11-24 | Implementação local e QA do mural de apoiadores e da demonstração isolada | [REV-005](reviews/REV-005-mural-apoiadores.md) |
| 2026-11-24 | Aprovação G5 do mural e verificação da SPEC-003 | [REV-005](reviews/REV-005-mural-apoiadores.md) |
| 2026-11-24 | Aprovação e implementação local da vitrine de apoiadores em superfície clara | [TASK-007](tasks/TASK-007-vitrine-de-apoiadores.md) · [Auditoria](docs/audits/SPONSORS_VISUAL_REFACTOR.md) |
| 2026-11-24 | G5 aprovado para a composição demonstrada na prévia local | [REV-006](reviews/REV-006-vitrine-de-apoiadores.md) |
| 2026-11-24 | Consolidação local de Atletas e Galeria em “Aceffut em imagens”, com prévia para G5 | [TASK-008](tasks/TASK-008-galeria-editorial.md) · [Auditoria](docs/audits/GALLERY_EDITORIAL_REFACTOR.md) |
| 2026-11-24 | G5 aprovado para a galeria editorial demonstrada no servidor local | [REV-007](reviews/REV-007-galeria-editorial.md) |
| 2026-11-24 | Correção local de enquadramentos fotográficos no hero, na home, na galeria e em notícias | [Auditoria](docs/audits/IMAGE_FRAMING_AUDIT.md) |
| 2026-11-24 | Restauração local da direção de arte, consolidação da home e prévia combinada da galeria e dos apoiadores | [Auditoria](docs/audits/PREMIUM_VISUAL_RESTORATION.md) · [REV-009](reviews/REV-009-restauracao-visual-aceff.md) |
| 2026-11-24 | Implementação local da jornada de formação e da consulta por categoria | [Auditoria](docs/audits/FORMATION_JOURNEY.md) · [REV-010](reviews/REV-010-jornada-formacao.md) |
| 2026-11-24 | G5 aprovado e build público local validado com seis fotos autorizadas para Formação | [REV-010](reviews/REV-010-jornada-formacao.md) · [Auditoria](docs/audits/FORMATION_JOURNEY.md) |
| 2026-11-25 | Implementação local do cabeçalho, navegação, Hero e faixa com QA visual em 12 resoluções | [TASK-012](tasks/TASK-012-hero-navegacao.md) · [Auditoria](docs/audits/HERO_NAVIGATION_REFACTOR.md) |
| 2026-11-25 | G5 aprovado para a entrega local da TASK-012 | [REV-011](reviews/REV-011-hero-navegacao.md) |
| 2026-11-25 | Refatoração local de Sobre com os idealizadores, os pilares e as fotos do acervo. QA da seção concluído. | [TASK-013](tasks/TASK-013-sobre-aceff.md) · [REV-012](reviews/REV-012-sobre-aceff.md) |
| 2026-11-25 | G5 aprovado para a TASK-013, integrada em `b374c59` com CI e Quality verdes na `main` | [REV-012](reviews/REV-012-sobre-aceff.md) |
| 2026-11-25 | Refatoração local da Metodologia com foto autorizada para a seção e QA responsivo registrado | [TASK-014](tasks/TASK-014-metodologia.md) · [REV-013](reviews/REV-013-metodologia.md) |
| 2026-11-25 | Refatoração local de Interesse em matrícula com encaminhamento ao Instagram e cópia de mensagem | [TASK-015](tasks/TASK-015-matricula.md) · [REV-014](reviews/REV-014-matricula.md) |
| 2026-11-25 | Refatoração local de Onde fica a Aceffut com dois polos e mapa interativo | [TASK-016](tasks/TASK-016-localizacao.md) · [REV-015](reviews/REV-015-localizacao.md) |
| 2026-11-25 | Brasão transparente, remoção da rota de Competições, assinatura EPM DevTech e retorno ao topo validados na prévia local, com G5 aprovado | [TASK-017](tasks/TASK-017-acabamentos.md) · [REV-016](reviews/REV-016-acabamentos.md) |
| 2026-11-25 | Masonry responsivo da galeria completa com proporções naturais e navegação preservada | [TASK-018](tasks/TASK-018-galeria-completa.md) · [REV-017](reviews/REV-017-galeria-completa.md) |
| 2026-11-25 | Padronização do nome Aceffut e seção Equipe demonstrativa na prévia comercial, com G5 aprovado | [TASK-019](tasks/TASK-019-equipe-identidade.md) · [REV-018](reviews/REV-018-equipe-identidade.md) |
| 2026-12-02 | Builds público e de prévia validados após restringir os perfis demonstrativos à prévia combinada | [TASK-021](tasks/TASK-021-publicacao-equipe.md) · [REV-019](reviews/REV-019-publicacao-equipe.md) |
| 2026-12-02 | Home compacta e páginas temáticas implementadas para revisão local | [TASK-022](tasks/TASK-022-navegacao-por-paginas.md) · [REV-020](reviews/REV-020-navegacao-por-paginas.md) |
| 2026-12-02 | Três marcos com fontes oficiais incluídos na prévia local de Sobre | [TASK-023](tasks/TASK-023-historia-institucional.md) · [REV-021](reviews/REV-021-historia-institucional.md) |
| 2026-12-02 | Aceite editorial dos três marcos aplicado ao build público de Sobre | [SPEC-020](specs/SPEC-020-historia-institucional.md) · [REV-021](reviews/REV-021-historia-institucional.md) |
| 2026-12-02 | Seção de pilares institucionais atualizada nos dois builds | [TASK-024](tasks/TASK-024-pilares-institucionais.md) · [REV-022](reviews/REV-022-pilares-institucionais.md) |
| 2026-12-02 | Dois indicadores documentados disponíveis na prévia local de Sobre | [TASK-025](tasks/TASK-025-indicadores-institucionais.md) · [REV-023](reviews/REV-023-indicadores-institucionais.md) |
| 2026-12-02 | Jornada de Matrículas orienta a consulta de categorias e o envio pelo Instagram nos dois builds locais | [TASK-026](tasks/TASK-026-jornada-matriculas.md) · [REV-024](reviews/REV-024-jornada-matriculas.md) |

---

## Como atualizar este arquivo

1. A mudança precisa estar coberta por uma SPEC aprovada ou por uma tarefa de manutenção documental.
2. Atualize apenas as seções afetadas.
3. Registre a linha no **Histórico de Atualizações** com data e evidência.
4. Se a mudança for arquitetural, crie ou atualize a ADR correspondente **antes** de refletir aqui.

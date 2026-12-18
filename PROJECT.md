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
| Última atualização | `2026-12-18` |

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
| Automação CI/CD | GitHub Actions executa CI e Quality em `develop`. O gatilho automático para `main` está em `develop` e o CD depende do secret da Cloudflare no GitHub. A versão 1.1.0 foi publicada pelo Wrangler local | [Workflows](.github/workflows/) · [Release 1.1.0](docs/RELEASE-1.1.0-CANDIDATO.md) |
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

A implementação de base foi validada nas branches `develop` e `main` no commit `c86fc31`, com CI e Quality verdes na `main` para esse commit. O [checklist histórico](docs/RELEASE-1.0.0.md) registra o candidato `6cf6cbe` com as correções das TASK-002, TASK-003 e TASK-004. O [candidato 1.0.0](docs/RELEASE-1.0.0-CANDIDATO.md) documenta a promoção de dezembro. O Worker serve a versão 1.1.0 de `44276c8`, publicada pelo Wrangler local após CI e Quality verdes em `develop`. [Registro da release](docs/RELEASE-1.1.0-CANDIDATO.md)

---

## 5. Artefatos Ativos

### 5.1 Specs

| ID | Título | Status | Aprovada por | Data |
| --- | --- | --- | --- | --- |
| [SPEC-001](specs/SPEC-001-site-institucional.md) | Site Institucional e Blog Estático Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-11-23 |
| [SPEC-002](specs/SPEC-002-auditoria-identidade-aceff.md) | Auditoria transversal e refinamento Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-003](specs/SPEC-003-mural-apoiadores.md) | Mural institucional de apoiadores | `superseded` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-004](specs/SPEC-004-vitrine-de-apoiadores.md) | Refatoração visual do mural da Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-005](specs/SPEC-005-galeria-editorial.md) | Consolidação da galeria editorial esportiva | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-006](specs/SPEC-006-enquadramento-fotografico.md) | Enquadramento fotográfico responsivo | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-007](specs/SPEC-007-restauracao-visual-aceff.md) | Restauração da direção de arte da Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-008](specs/SPEC-008-jornada-formacao.md) | Jornada interativa de formação esportiva | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-009](specs/SPEC-009-hero-navegacao.md) | Hero e navegação institucional | `verified` | Elessandro / EPMDEVTECH | 2026-11-24 |
| [SPEC-010](specs/SPEC-010-sobre-aceff.md) | Refatoração editorial da seção Sobre a Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-011](specs/SPEC-011-metodologia.md) | Refatoração editorial de Como se aprende futsal | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-012](specs/SPEC-012-matricula.md) | Refatoração de Interesse em matrícula | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-013](specs/SPEC-013-localizacao.md) | Refatoração de Onde fica a Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-014](specs/SPEC-014-acabamentos.md) | Brasão, navegação, créditos e retorno ao topo | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-015](specs/SPEC-015-galeria-completa.md) | Masonry da galeria completa | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-016](specs/SPEC-016-equipe-identidade.md) | Equipe Aceffut e padronização institucional | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-017](specs/SPEC-017-publicacao-conteudo.md) | Publicação de conteúdo autorizado | `verified` | Elessandro / EPMDEVTECH | 2026-11-25 |
| [SPEC-018](specs/SPEC-018-publicacao-equipe.md) | Publicação da equipe oficial | `verified` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-019](specs/SPEC-019-navegacao-por-paginas.md) | Navegação por páginas e Home compacta | `verified` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-020](specs/SPEC-020-historia-institucional.md) | História institucional da Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-021](specs/SPEC-021-pilares-institucionais.md) | Pilares institucionais da Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-022](specs/SPEC-022-indicadores-institucionais.md) | Indicadores institucionais da Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-023](specs/SPEC-023-jornada-matriculas.md) | Jornada de Matrículas | `verified` | Elessandro / EPMDEVTECH | 2026-12-02 |
| [SPEC-024](specs/SPEC-024-acervo-esportivo.md) | Acervo esportivo por temporada | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-025](specs/SPEC-025-integracao-editorial.md) | Integração editorial do acervo esportivo | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-026](specs/SPEC-026-trajetorias-esportivas.md) | Trajetórias esportivas | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-027](specs/SPEC-027-projetos-sociais.md) | Projetos sociais | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-028](specs/SPEC-028-contato-de-patrocinio.md) | Contato de patrocínio | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-029](specs/SPEC-029-transparencia.md) | Transparência | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-030](specs/SPEC-030-host-canonico-metadados.md) | Host canônico e metadados | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-031](specs/SPEC-031-destinos-editoriais-da-home.md) | Destinos editoriais da Home | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-032](specs/SPEC-032-regressao-integrada.md) | Regressão integrada dos builds locais | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-033](specs/SPEC-033-preparacao-candidato-release.md) | Preparação do candidato público a release | `verified` | Elessandro / EPMDEVTECH | 2026-12-03 |
| [SPEC-034](specs/SPEC-034-ctas-navegacao.md) | CTAs e navegação | `verified` | Elessandro / EPMDEVTECH | 2026-12-04 |
| [SPEC-035](specs/SPEC-035-apresentacao-institucional-home.md) | Indicadores e apresentação institucional da Home | `verified` | Elessandro / EPMDEVTECH | 2026-12-04 |
| [SPEC-036](specs/SPEC-036-autoridade-esportiva-home.md) | Conquistas e impacto social na Home | `verified` | Elessandro / EPMDEVTECH | 2026-12-04 |
| [SPEC-037](specs/SPEC-037-noticias-galeria-apoiadores-home.md) | Notícias, galeria e apoiadores na Home | `verified` | Elessandro / EPMDEVTECH | 2026-12-04 |
| [SPEC-038](specs/SPEC-038-refinamento-matriculas.md) | Refinamento da jornada de Matrículas | `verified` | Elessandro / EPMDEVTECH | 2026-12-04 |
| [SPEC-039](specs/SPEC-039-jornada-patrocinio.md) | Refinamento da jornada de patrocínio | `verified` | Elessandro / EPMDEVTECH | 2026-12-04 |
| [SPEC-040](specs/SPEC-040-navegacao-consistencia-editorial.md) | Navegação global e consistência editorial | `verified` | Elessandro / EPMDEVTECH | 2026-12-04 |
| [SPEC-041](specs/SPEC-041-refinamento-visual-responsivo.md) | Refinamento visual e responsividade | `verified` | Elessandro / EPMDEVTECH | 2026-12-04 |
| [SPEC-042](specs/SPEC-042-regressao-tecnica-refinamento.md) | Regressão técnica do refinamento | `verified` | Elessandro / EPMDEVTECH | 2026-12-05 |
| [SPEC-043](specs/SPEC-043-evolucao-cromatica-aceffut.md) | Evolução cromática incremental da Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-12-13 |
| [SPEC-044](specs/SPEC-044-hero-geometria-tatica.md) | Redesign geométrico da Hero da Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-12-13 |
| [SPEC-045](specs/SPEC-045-piloto-scroll-reveal.md) | Piloto de Scroll Reveal na Home | `verified` | Elessandro / EPMDEVTECH | 2026-12-14 |
| [SPEC-046](specs/SPEC-046-expansao-scroll-reveal.md) | Expansão do Scroll Reveal na Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-12-14 |
| [SPEC-047](specs/SPEC-047-cabecalho-adaptativo.md) | Cabeçalho adaptativo com efeito fosco e acabamento dourado | `verified` | Elessandro / EPMDEVTECH | 2026-12-16 |
| [SPEC-048](specs/SPEC-048-rodape-editorial.md) | Rodapé global editorial com geometria tática | `verified` | Elessandro / EPMDEVTECH | 2026-12-16 |
| [SPEC-049](specs/SPEC-049-grade-editorial-noticias.md) | Grade editorial de Notícias da Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-12-16 |
| [SPEC-050](specs/SPEC-050-linha-do-tempo-noticias.md) | Linha do tempo editorial de Notícias | `verified` | Elessandro / EPMDEVTECH | 2026-12-16 |
| [SPEC-051](specs/SPEC-051-sistema-fotografico.md) | Sistema fotográfico global e evolução do Masonry | `verified` | Elessandro / EPMDEVTECH | 2026-12-17 |
| [SPEC-052](specs/SPEC-052-redesign-sobre.md) | Redesign de Sobre a Aceffut | `verified` | Elessandro / EPMDEVTECH | 2026-12-17 |
| [SPEC-053](specs/SPEC-053-redesign-apoiadores.md) | Atuação e Patrocínio em Apoiadores | `verified` | Elessandro / EPMDEVTECH | 2026-12-17 |
| [SPEC-054](specs/SPEC-054-impeccable-home.md) | Cinco findings do Impeccable na Home | `verified` | Elessandro / EPMDEVTECH | 2026-12-17 |
| [SPEC-055](specs/SPEC-055-visibilidade-imagens-home.md) | Visibilidade de fotos e marcas na Home | `verified` | Elessandro / EPMDEVTECH | 2026-12-17 |
| [SPEC-056](specs/SPEC-056-abertura-institucional-home.md) | Abertura institucional da Home | `implemented` | Elessandro / EPMDEVTECH | 2026-12-17 |
| [SPEC-057](specs/SPEC-057-navegacao-unificada.md) | Navegação global unificada | `implemented` | Elessandro / EPMDEVTECH | 2026-12-18 |
| [SPEC-058](specs/SPEC-058-sistema-tipografico-global.md) | Sistema tipográfico global | `implemented` | Elessandro / EPMDEVTECH | 2026-12-18 |

O [DESIGN-001](specs/DESIGN-001-site-institucional.md) documenta a base do MVP. O [DESIGN-002](specs/DESIGN-002-refinamento-identidade-aceff.md) tem G2 aprovado para o refinamento da TASK-005. O [DESIGN-009](specs/DESIGN-009-hero-navegacao.md) registra a referência visual aprovada para cabeçalho e Hero.

O [DISC-040](specs/DISC-040-hero-geometria-tatica.md), o [DESIGN-040](specs/DESIGN-040-hero-geometria-tatica.md) e a [SPEC-044](specs/SPEC-044-hero-geometria-tatica.md) têm G1, G2 e G3 aprovados. A Hero geométrica passou pelo G5 no candidato integrado `ce799c5`. [REV-045](reviews/REV-045-hero-geometria-tatica.md#aceite-g5)

O [DISC-041](specs/DISC-041-scroll-reveal.md), o [DESIGN-041](specs/DESIGN-041-scroll-reveal.md) e a [SPEC-045](specs/SPEC-045-piloto-scroll-reveal.md) têm G1, G2 e G3 aprovados. A [TASK-049](tasks/TASK-049-piloto-scroll-reveal.md) foi concluída após o aceite G5 do piloto. [REV-046](reviews/REV-046-piloto-scroll-reveal.md)

A TASK-050 concluiu a expansão do Scroll Reveal na Home, nas rotas públicas e no catálogo da prévia. A REV-047 registra o parecer independente e o aceite humano do G5 para o build corrigido. [Design](specs/DESIGN-042-expansao-scroll-reveal.md) · [SPEC-046](specs/SPEC-046-expansao-scroll-reveal.md) · [TASK-050](tasks/TASK-050-expansao-scroll-reveal.md) · [REV-047](reviews/REV-047-expansao-scroll-reveal.md)

O [DISC-042](specs/DISC-042-navegacao-adaptativa.md), o [DESIGN-043](specs/DESIGN-043-cabecalho-adaptativo.md) e a [SPEC-047](specs/SPEC-047-cabecalho-adaptativo.md) registram o cabeçalho adaptativo com efeito fosco e acabamento dourado. A implementação e as verificações da [TASK-051](tasks/TASK-051-cabecalho-adaptativo.md) estão registradas na [REV-048](reviews/REV-048-cabecalho-adaptativo.md), com o G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-16.

O rodapé editorial recebeu aceite G1, G2 e G3 em 2026-12-16. A REV-049 registra a verificação do reveal seletivo, o aceite visual após o ajuste circular do escudo e a aprovação final do G5 por Elessandro / EPMDEVTECH em 2026-12-17. A TASK-052 foi concluída. [DISC-043](specs/DISC-043-rodape-editorial.md) · [DESIGN-044](specs/DESIGN-044-rodape-editorial.md) · [SPEC-048](specs/SPEC-048-rodape-editorial.md) · [REV-049](reviews/REV-049-rodape-editorial.md#aceite-g5)

A grade editorial de Notícias recebeu aceite G1, G2 e G3 em 2026-12-16. A listagem funcional está na prévia local em `/noticias`, com o catálogo compartilhado no HTML estático e no React. [DISC-044](specs/DISC-044-grade-editorial-noticias.md) · [DESIGN-045](specs/DESIGN-045-grade-editorial-noticias.md#aprovação-g2) · [SPEC-049](specs/SPEC-049-grade-editorial-noticias.md) · [TASK-053](tasks/TASK-053-grade-editorial-noticias.md)

A linha do tempo de Notícias recebeu aceite G1, G2, G3 e G5 em 2026-12-16. O candidato local agrupa matérias publicadas por ano e reúne as notas elegíveis no grupo de revisão do build de prévia. [SPEC-050](specs/SPEC-050-linha-do-tempo-noticias.md) · [REV-051](reviews/REV-051-linha-do-tempo-noticias.md)

O sistema tipográfico global usa Barlow Condensed 700/800 e Source Sans 3 Variable 400–700, com fontes locais, tokens em `@theme` e medida de leitura de 68 ch nos artigos. A implementação, o G4 e o aceite G5 por Elessandro / EPMDEVTECH em 2026-12-18 estão registrados na [REV-059](reviews/REV-059-tipografia-global.md). [SPEC-058](specs/SPEC-058-sistema-tipografico-global.md) · [TASK-063](tasks/TASK-063-tipografia-global.md)

### 5.2 Tarefas

| ID | Spec | Título | Status |
| --- | --- | --- | --- |
| [TASK-001](tasks/TASK-001-desenvolvimento-site-aceff.md) | SPEC-001 | Desenvolvimento do Site Institucional e Blog Estático Aceffut | `done` |
| [TASK-002](tasks/TASK-002-qa-desempenho-acessibilidade.md) | SPEC-001 | Corrigir desempenho móvel e acessibilidade da home | `done` |
| [TASK-003](tasks/TASK-003-wrangler-assets-estaticos.md) | SPEC-001 | Corrigir configuração de assets estáticos no Wrangler | `done` |
| [TASK-004](tasks/TASK-004-cobertura-schemas-zod.md) | SPEC-001 | Completar a cobertura unitária dos schemas Zod | `done` |
| [TASK-005](tasks/TASK-005-auditoria-identidade-aceff.md) | SPEC-002 | Auditoria e refinamento do protótipo Aceffut | `done` |
| [TASK-006](tasks/TASK-006-mural-apoiadores.md) | SPEC-003 | Mural de apoiadores e patrocinadores | `done` |
| [TASK-007](tasks/TASK-007-vitrine-de-apoiadores.md) | SPEC-004 | Refatoração da vitrine de apoiadores | `done` |
| [TASK-008](tasks/TASK-008-galeria-editorial.md) | SPEC-005 | Auditoria e refatoração da galeria editorial | `done` |
| [TASK-009](tasks/TASK-009-enquadramento-fotografico.md) | SPEC-006 | Enquadramento fotográfico responsivo | `done` |
| [TASK-010](tasks/TASK-010-restauracao-visual-aceff.md) | SPEC-007 | Restauração da direção de arte e prévia combinada | `done` |
| [TASK-011](tasks/TASK-011-jornada-formacao.md) | SPEC-008 | Jornada de formação esportiva e consulta por categoria | `done` |
| [TASK-012](tasks/TASK-012-hero-navegacao.md) | SPEC-009 | Hero e navegação institucional | `done` |
| [TASK-013](tasks/TASK-013-sobre-aceff.md) | SPEC-010 | Sobre a Aceffut e idealizadores | `done` |
| [TASK-014](tasks/TASK-014-metodologia.md) | SPEC-011 | Como se aprende futsal | `done` |
| [TASK-015](tasks/TASK-015-matricula.md) | SPEC-012 | Interesse em matrícula | `done` |
| [TASK-016](tasks/TASK-016-localizacao.md) | SPEC-013 | Onde fica a Aceffut | `done` |
| [TASK-017](tasks/TASK-017-acabamentos.md) | SPEC-014 | Quatro ajustes pontuais na Aceffut | `done` |
| [TASK-018](tasks/TASK-018-galeria-completa.md) | SPEC-015 | Galeria completa | `done` |
| [TASK-019](tasks/TASK-019-equipe-identidade.md) | SPEC-016 | Equipe Aceffut e nome institucional | `done` |
| [TASK-020](tasks/TASK-020-publicacao-conteudo.md) | SPEC-017 | Publicação de conteúdo autorizado | `done` |
| [TASK-021](tasks/TASK-021-publicacao-equipe.md) | SPEC-018 | Restringir perfis demonstrativos à prévia | `done` |
| [TASK-022](tasks/TASK-022-navegacao-por-paginas.md) | SPEC-019 | Navegação por páginas e Home compacta | `done` |
| [TASK-023](tasks/TASK-023-historia-institucional.md) | SPEC-020 | História institucional em Sobre | `done` |
| [TASK-024](tasks/TASK-024-pilares-institucionais.md) | SPEC-021 | Pilares institucionais em Sobre | `done` |
| [TASK-025](tasks/TASK-025-indicadores-institucionais.md) | SPEC-022 | Indicadores institucionais em Sobre | `done` |
| [TASK-026](tasks/TASK-026-jornada-matriculas.md) | SPEC-023 | Jornada de Matrículas | `done` |
| [TASK-027](tasks/TASK-027-acervo-esportivo.md) | SPEC-024 | Acervo esportivo por temporada | `done` |
| [TASK-028](tasks/TASK-028-integracao-editorial.md) | SPEC-025 | Integração editorial do acervo esportivo | `done` |
| [TASK-029](tasks/TASK-029-trajetorias-esportivas.md) | SPEC-026 | Demonstração de trajetórias esportivas | `done` |
| [TASK-030](tasks/TASK-030-projetos-sociais.md) | SPEC-027 | Registros históricos de projetos sociais | `done` |
| [TASK-031](tasks/TASK-031-contato-de-patrocinio.md) | SPEC-028 | Contato de patrocínio na prévia | `done` |
| [TASK-032](tasks/TASK-032-transparencia.md) | SPEC-029 | Referências oficiais em Transparência | `done` |
| [TASK-033](tasks/TASK-033-host-canonico-metadados.md) | SPEC-030 | Host canônico e metadados | `done` |
| [TASK-034](tasks/TASK-034-destinos-editoriais-da-home.md) | SPEC-031 | Destinos editoriais da Home | `done` |
| [TASK-035](tasks/TASK-035-regressao-integrada.md) | SPEC-032 | Regressão integrada dos builds locais | `done` |
| [TASK-036](tasks/TASK-036-preparacao-candidato-release.md) | SPEC-033 | Preparação do candidato público a release | `done` |
| [TASK-037](tasks/TASK-037-ctas-navegacao.md) | SPEC-034 | CTAs e navegação | `done` |
| [TASK-038](tasks/TASK-038-apresentacao-institucional-home.md) | SPEC-035 | Indicadores e apresentação institucional da Home | `done` |
| [TASK-039](tasks/TASK-039-autoridade-esportiva-home.md) | SPEC-036 | Conquistas e impacto social na Home | `done` |
| [TASK-040](tasks/TASK-040-noticias-galeria-apoiadores-home.md) | SPEC-037 | Notícias, galeria e apoiadores na Home | `done` |
| [TASK-041](tasks/TASK-041-refinamento-matriculas.md) | SPEC-038 | Refinamento da jornada de Matrículas | `done` |
| [TASK-042](tasks/TASK-042-jornada-patrocinio.md) | SPEC-039 | Refinamento da jornada de patrocínio | `done` |
| [TASK-043](tasks/TASK-043-navegacao-consistencia-editorial.md) | SPEC-040 | Navegação global e consistência editorial | `done` |
| [TASK-044](tasks/TASK-044-refinamento-visual-responsivo.md) | SPEC-041 | Refinamento visual e responsividade | `done` |
| [TASK-045](tasks/TASK-045-regressao-tecnica-refinamento.md) | SPEC-042 | SEO, acessibilidade e performance | `done` |
| [TASK-046](tasks/TASK-046-evolucao-cromatica-aceffut.md) | SPEC-043 | Fundação cromática, Formação e Hero | `done` |
| [TASK-047](tasks/TASK-047-validacao-evolucao-cromatica.md) | SPEC-043 | Validação integrada da evolução cromática | `done` |
| [TASK-048](tasks/TASK-048-hero-geometria-tatica.md) | SPEC-044 | Implementar e validar a Hero com geometria tática | `done` |
| [TASK-049](tasks/TASK-049-piloto-scroll-reveal.md) | SPEC-045 | Implementar e validar o piloto de Scroll Reveal | `done` |
| [TASK-050](tasks/TASK-050-expansao-scroll-reveal.md) | SPEC-046 | Expandir o Scroll Reveal nas rotas da Aceffut | `done` |
| [TASK-051](tasks/TASK-051-cabecalho-adaptativo.md) | SPEC-047 | Implementar o cabeçalho adaptativo com acabamento dourado | `done` |
| [TASK-052](tasks/TASK-052-rodape-editorial.md) | SPEC-048 | Validar e finalizar o rodapé editorial | `done` |
| [TASK-053](tasks/TASK-053-grade-editorial-noticias.md) | SPEC-049 | Implementar e verificar a grade editorial de Notícias | `done` |
| [TASK-054](tasks/TASK-054-linha-do-tempo-noticias.md) | SPEC-050 | Integrar e verificar a linha do tempo de Notícias | `done` |
| [TASK-055](tasks/TASK-055-piloto-fotografico.md) | SPEC-051 | Pilotar o sistema fotográfico na galeria | `done` |
| [TASK-056](tasks/TASK-056-aplicacao-fotografica-global.md) | SPEC-051 | Aplicar o sistema fotográfico às rotas elegíveis | `done` |
| [TASK-057](tasks/TASK-057-redesign-sobre.md) | SPEC-052 | Implementar o redesign de Sobre | `done` |
| [TASK-058](tasks/TASK-058-redesign-apoiadores.md) | SPEC-053 | Implementar o redesign de Atuação e Patrocínio | `done` |
| [TASK-059](tasks/TASK-059-impeccable-home.md) | SPEC-054 | Corrigir cinco findings do Impeccable na Home | `done` |
| [TASK-060](tasks/TASK-060-visibilidade-imagens-home.md) | SPEC-055 | Manter fotos e marcas visíveis na entrada da Home | `done` |
| [TASK-061](tasks/TASK-061-abertura-institucional-home.md) | SPEC-056 | Implementar e validar a abertura institucional da Home | `done` |
| [TASK-062](tasks/TASK-062-navegacao-unificada.md) | SPEC-057 | Navegação unificada ACEFFUT | `in-progress` |
| [TASK-063](tasks/TASK-063-tipografia-global.md) | SPEC-058 | Sistema tipográfico global | `done` |

### 5.3 ADRs

| ID | Título | Status | Data |
| --- | --- | --- | --- |
| [ADR-0001](adr/0001-adotar-universal-sdd.md) | Adotar o Universal SDD como processo de desenvolvimento | `accepted` | 2026-11-23 |
| [ADR-0002](adr/0002-stack-frontend-ssg.md) | Stack Front-end, SSG e Deploy na Cloudflare | `accepted` | 2026-11-23 |
| [ADR-0003](adr/0003-mapa-dos-polos.md) | Cartografia interativa dos polos da Aceffut | proposta | 2026-11-25 |
| [ADR-0004](adr/0004-sistema-de-movimento.md) | Controlador compartilhado para revelação por rolagem | `accepted` | 2026-12-14 |

### 5.4 Reviews

| ID | Alvo | Tipo | Resultado |
| --- | --- | --- | --- |
| [REV-001](reviews/REV-001-site-institucional.md) | TASK-001, TASK-002 / SPEC-001 | design + código | aprovado para `2429b3a` |
| [REV-002](reviews/REV-002-wrangler-assets-estaticos.md) | TASK-003 / SPEC-001 | código | aprovado para `7167fbb` |
| [REV-003](reviews/REV-003-cobertura-schemas-zod.md) | TASK-004 / SPEC-001 | código | aprovado para `6cf6cbe` |
| [REV-004](reviews/REV-004-identidade-visual-aceff.md) | TASK-005 / SPEC-002 | design + código | G5 aprovado para o recorte local e o ajuste da foto. CA-07 e CA-08 verificados em `1d8b6be` |
| [REV-005](reviews/REV-005-mural-apoiadores.md) | TASK-006 / SPEC-003 | design + código | aprovado |
| [REV-006](reviews/REV-006-vitrine-de-apoiadores.md) | TASK-007 / SPEC-004 | design + código | aprovado para as composições demonstrada e pública local |
| [REV-007](reviews/REV-007-galeria-editorial.md) | TASK-008 / SPEC-005 | design + código | aprovado para as composições demonstrada e pública local |
| [REV-008](reviews/REV-008-enquadramento-fotografico.md) | TASK-009 / SPEC-006 | design + código | aprovado para o recorte local |
| [REV-009](reviews/REV-009-restauracao-visual-aceff.md) | TASK-010 / SPEC-007 | design + código | aprovado para o recorte local |
| [REV-010](reviews/REV-010-jornada-formacao.md) | TASK-011 / SPEC-008 | design + código | aprovado |
| [REV-011](reviews/REV-011-hero-navegacao.md) | TASK-012 / SPEC-009 | design + código | aprovado para a entrega local |
| [REV-012](reviews/REV-012-sobre-aceff.md) | TASK-013 / SPEC-010 | design + código | aprovado para `b374c59` |
| [REV-013](reviews/REV-013-metodologia.md) | TASK-014 / SPEC-011 | design + código | aprovado para o recorte local |
| [REV-014](reviews/REV-014-matricula.md) | TASK-015 / SPEC-012 | design + código | aprovado para o recorte local |
| [REV-015](reviews/REV-015-localizacao.md) | TASK-016 / SPEC-013 | design + código | aprovado para o recorte local |
| [REV-016](reviews/REV-016-acabamentos.md) | TASK-017 / SPEC-014 | design + código | aprovado para a entrega local |
| [REV-017](reviews/REV-017-galeria-completa.md) | TASK-018 / SPEC-015 | design + código | aprovado para o recorte local |
| [REV-018](reviews/REV-018-equipe-identidade.md) | TASK-019 / SPEC-016 | design + código | aprovado |
| [REV-019](reviews/REV-019-publicacao-equipe.md) | TASK-021 / SPEC-018 | design + código | aprovado para o recorte local |
| [REV-020](reviews/REV-020-navegacao-por-paginas.md) | TASK-022 / SPEC-019 | design + código | aprovado para o recorte local |
| [REV-021](reviews/REV-021-historia-institucional.md) | TASK-023 / SPEC-020 | design + código | aprovado para o recorte local |
| [REV-022](reviews/REV-022-pilares-institucionais.md) | TASK-024 / SPEC-021 | design + código | aprovado para o recorte local |
| [REV-023](reviews/REV-023-indicadores-institucionais.md) | TASK-025 / SPEC-022 | design + código | aprovado para o recorte local |
| [REV-024](reviews/REV-024-jornada-matriculas.md) | TASK-026 / SPEC-023 | design + código | aprovado para o recorte local |
| [REV-025](reviews/REV-025-acervo-esportivo.md) | TASK-027 / SPEC-024 | design + código | aprovado para o recorte local |
| [REV-026](reviews/REV-026-integracao-editorial.md) | TASK-028 / SPEC-025 | design + código | aprovado para o recorte local |
| [REV-027](reviews/REV-027-trajetorias-esportivas.md) | TASK-029 / SPEC-026 | design + código | aprovado para o recorte local |
| [REV-028](reviews/REV-028-projetos-sociais.md) | TASK-030 / SPEC-027 | design + código | aprovado para o recorte local |
| [REV-029](reviews/REV-029-contato-de-patrocinio.md) | TASK-031 / SPEC-028 | design + código | aprovado para o recorte local |
| [REV-030](reviews/REV-030-transparencia.md) | TASK-032 / SPEC-029 | design + código | aprovado para o recorte local |
| [REV-031](reviews/REV-031-host-canonico-metadados.md) | TASK-033 / SPEC-030 | design + código | aprovado |
| [REV-032](reviews/REV-032-destinos-editoriais-da-home.md) | TASK-034 / SPEC-031 | design + código | aprovado para o recorte local |
| [REV-033](reviews/REV-033-regressao-integrada.md) | TASK-035 / SPEC-032 | código + QA | aprovado para a entrega local |
| [REV-034](reviews/REV-034-preparacao-candidato-release.md) | TASK-036 / SPEC-033 | documentação + QA | aprovado para a preparação documental |
| [REV-035](reviews/REV-035-ctas-navegacao.md) | TASK-037 / SPEC-034 | design + código | G5 aprovado para `b0d4195` |
| [REV-036](reviews/REV-036-apresentacao-institucional-home.md) | TASK-038 / SPEC-035 | design + código | G5 aprovado para `c7f1ef7` |
| [REV-037](reviews/REV-037-autoridade-esportiva-home.md) | TASK-039 / SPEC-036 | design + código | G5 aprovado para `66ee24e` |
| [REV-038](reviews/REV-038-noticias-galeria-apoiadores-home.md) | TASK-040 / SPEC-037 | design + código | G5 aprovado para `710cb6f` |
| [REV-039](reviews/REV-039-refinamento-matriculas.md) | TASK-041 / SPEC-038 | design + código | G5 aprovado para `7f19ad2` |
| [REV-040](reviews/REV-040-jornada-patrocinio.md) | TASK-042 / SPEC-039 | design + código | G5 aprovado para `5a3e6b1` |
| [REV-041](reviews/REV-041-navegacao-consistencia-editorial.md) | TASK-043 / SPEC-040 | design + código | G5 aprovado para `6a1d22d` |
| [REV-042](reviews/REV-042-refinamento-visual-responsivo.md) | TASK-044 / SPEC-041 | design + código | G5 aprovado |
| [REV-043](reviews/REV-043-regressao-tecnica-refinamento.md) | TASK-045 / SPEC-042 | código + QA | G5 aprovado para `d426a3f` |
| [REV-044](reviews/REV-044-evolucao-cromatica-aceffut.md) | TASK-046, TASK-047 / SPEC-043 | design + código | G5 aprovado por Elessandro / EPMDEVTECH para o candidato local |
| [REV-045](reviews/REV-045-hero-geometria-tatica.md) | TASK-048 / SPEC-044 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH para `ce799c5` |
| [REV-046](reviews/REV-046-piloto-scroll-reveal.md) | TASK-049 / SPEC-045 | design + código | G5 aprovado por Elessandro / EPMDEVTECH para o piloto corrigido |
| [REV-047](reviews/REV-047-expansao-scroll-reveal.md) | TASK-050 / SPEC-046 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH para o candidato corrigido |
| [REV-048](reviews/REV-048-cabecalho-adaptativo.md) | TASK-051 / SPEC-047 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-16 |
| [REV-049](reviews/REV-049-rodape-editorial.md) | TASK-052 / SPEC-048 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-17 |
| [REV-050](reviews/REV-050-grade-editorial-noticias.md) | TASK-053 / SPEC-049 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH para `1cb5dff` |
| [REV-051](reviews/REV-051-linha-do-tempo-noticias.md) | TASK-054 / SPEC-050 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH para o candidato local |
| [REV-052](reviews/REV-052-sistema-fotografico.md) | TASK-055, TASK-056 / SPEC-051 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-17 |
| [REV-053](reviews/REV-053-redesign-sobre.md) | TASK-057 / SPEC-052 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-17 |
| [REV-054](reviews/REV-054-redesign-apoiadores.md) | TASK-058 / SPEC-053 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-17 |
| [REV-055](reviews/REV-055-impeccable-home.md) | TASK-059 / SPEC-054 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-17 |
| [REV-056](reviews/REV-056-visibilidade-imagens-home.md) | TASK-060 / SPEC-055 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-17 |
| [REV-057](reviews/REV-057-brand-preloader.md) | TASK-061 / SPEC-056 | design + código + QA | G4 concluído; G5 pendente |
| [REV-058](reviews/REV-058-navegacao-unificada.md) | TASK-062 / SPEC-057 | design + código + QA | G4 concluído; G5 pendente |
| [REV-059](reviews/REV-059-tipografia-global.md) | TASK-063 / SPEC-058 | design + código + QA | G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-18 |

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
| Prévia de revisão | `http://localhost:5219` | Build público local no contêiner `aceffutfutsal-preview-1`, com Sobre e Apoiadores aprovados no G5. [REV-053](reviews/REV-053-redesign-sobre.md) · [REV-054](reviews/REV-054-redesign-apoiadores.md) |
| Staging | a definir | — |
| Domínio canônico observado | `https://aceffut.epmdevtech.com.br` | DNS aponta para a Vercel. A Home serviu os assets da versão 1.1.0 na verificação de 15/12/2026. [Verificação](docs/RELEASE-1.1.0-CANDIDATO.md#após-a-publicação) |
| Worker público | `https://aceffutfutsal.elessandrodev.workers.dev` | Release 1.1.0 de `44276c8`, versão `f084d359` a 100% do tráfego. [Verificação](docs/RELEASE-1.1.0-CANDIDATO.md#após-a-publicação) |

---

## 9. Riscos e Pendências

| # | Descrição | Impacto | Ação | Dono | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Canal de interesse em matrícula dependia do número oficial de WhatsApp | Médio | A seção passou a encaminhar ao Instagram oficial. [SPEC-012](specs/SPEC-012-matricula.md) | EPMDEVTECH | resolvido |
| 2 | Matérias sobre campeonatos e títulos em revisão editorial | Médio | Validar fatos e citações com a instituição antes de publicar | EPMDEVTECH | aberto |
| 3 | Critérios de aprovação de SPEC não acordados | Médio | Definir aprovadores | EPMDEVTECH | resolvido |
| 4 | Licença do repositório | Baixo | Elessandro / EPMDEVTECH definiu a licença MIT em 2026-12-03. [LICENSE](LICENSE) · [Escopo da licença](README.md#licença) | EPMDEVTECH | resolvido |
| 5 | Variação de desempenho móvel e desvios de acessibilidade na home | Alto | Correções validadas localmente e aprovadas no G5 | EPMDEVTECH | resolvido |
| 6 | Wrangler rejeita o binding no Worker só de assets | Alto | Correção validada com dry-run e aprovada no G5 | EPMDEVTECH | resolvido |
| 7 | Cobertura unitária incompleta no CA-03 | Médio | Cobertura validada localmente e aprovada na REV-003 | EPMDEVTECH | resolvido |
| 8 | LCP móvel acima de 2 s na simulação do Lighthouse | Alto | O build de `1d8b6be` atendeu à meta do CA-07 em cinco amostras com limitação aplicada pelo Chromium. Acompanhar a diferença entre os métodos na preparação da release. [Medições](reviews/REV-004-identidade-visual-aceff.md#verificação-do-sha-enviado-para-develop) | EPMDEVTECH | aberto |
| 9 | A vitrine de apoiadores depende das artes e autorizações institucionais | Médio | Confirmar vínculos, grafias, variantes e permissões. [Inventário](docs/audits/SPONSORS_VISUAL_REFACTOR.md) | Aceffut / EPMDEVTECH | aberto |
| 10 | A publicação da galeria dependia da autorização das fotos | Médio | Autorização concedida para as 12 fotos na SPEC-017. [Inventário](docs/audits/GALLERY_EDITORIAL_REFACTOR.md) | Aceffut / EPMDEVTECH | resolvido |
| 11 | Autorização da fotografia e confirmação da faixa etária e das categorias de formação do Hero | Médio | Elessandro confirmou em 2026-12-03 a autorização da Aceffut para a fotografia e a publicação dos dados de 5 a 17 anos e das seis categorias do Sub-07 ao Sub-17. [REV-011](reviews/REV-011-hero-navegacao.md) | Aceffut / EPMDEVTECH | resolvido |
| 12 | Direitos de uso das três fotos na página Sobre | Médio | Elessandro confirmou a autorização da Aceffut para a composição pública em 2026-12-03. [REV-012](reviews/REV-012-sobre-aceff.md) | Aceffut / EPMDEVTECH | resolvido |
| 13 | A seção pública de equipe depende de perfis e retratos oficiais autorizados | Médio | Validar o catálogo com a diretoria. A demonstração está restrita à prévia combinada. | Aceffut / EPMDEVTECH | aberto |
| 14 | Canal público de primeiro contato para patrocínio | Médio | Instagram institucional aprovado para encaminhar interessados ao responsável pelos apoios. [SPEC-034](specs/SPEC-034-ctas-navegacao.md) | Aceffut / EPMDEVTECH | resolvido |
| 15 | O acervo de Transparência depende do aceite público e dos documentos institucionais autorizados | Médio | Validar as três referências da prévia e indicar as versões de estatuto, instrumentos, relatórios e prestações aptas à publicação. [SPEC-029](specs/SPEC-029-transparencia.md) | Aceffut / EPMDEVTECH | aberto |
| 16 | A versão servida pela Vercel no domínio canônico expunha os perfis demonstrativos da equipe | Alto | O domínio público e o Worker omitem a equipe demonstrativa e retornam 404 para os dez retratos. [TASK-020](tasks/TASK-020-publicacao-conteudo.md#publicação-e-verificação-final-em-2026-12-03) | EPMDEVTECH | resolvido |
| 17 | `/sobre` no domínio canônico redirecionava para `/about`, que retornava 404 | Alto | Reteste de 2026-12-13 confirmou HTTP 200 sem redirecionamento, conteúdo de Sobre e canonical correto no domínio público e no Worker. [Ocorrência original](.sdd/evidencias/task-020-release/canonico-redirect-sobre.txt) · [Reteste](docs/RELEASE-SPEC-043-CANDIDATO.md#artefato-público-verificado-em-13122026) | EPMDEVTECH | resolvido |
| 18 | Home e Matrículas perdem o conteúdo após a montagem do React quando `IntersectionObserver` está indisponível | Alto | O piloto protege os observadores e preserva o conteúdo quando a API está ausente ou o registro falha. Regressão validada no build local. [Sonda da base](docs/audits/scroll-reveal/baseline/controles.json) · [QA do candidato](reviews/REV-046-piloto-scroll-reveal.md) | EPMDEVTECH | corrigido no candidato local |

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
| 2026-12-03 | Prévia local de Conquistas reúne três resultados de 2025 e 2026 com acesso por Notícias | [TASK-027](tasks/TASK-027-acervo-esportivo.md) · [REV-025](reviews/REV-025-acervo-esportivo.md) |
| 2026-12-03 | Prévia local vincula duas notas de Notícias aos três resultados exatos em Conquistas | [TASK-028](tasks/TASK-028-integracao-editorial.md) · [REV-026](reviews/REV-026-integracao-editorial.md) |
| 2026-12-03 | Prévia local demonstra uma trajetória fictícia e anônima com acesso por Formação | [TASK-029](tasks/TASK-029-trajetorias-esportivas.md) · [REV-027](reviews/REV-027-trajetorias-esportivas.md) |
| 2026-12-03 | Prévia local de Projetos sociais reúne dois registros do futsal no contraturno escolar, com acesso por Sobre | [TASK-030](tasks/TASK-030-projetos-sociais.md) · [REV-028](reviews/REV-028-projetos-sociais.md) |
| 2026-12-03 | Prévia local de Apoiadores orienta o primeiro contato de patrocínio pelo Instagram institucional | [TASK-031](tasks/TASK-031-contato-de-patrocinio.md) · [REV-029](reviews/REV-029-contato-de-patrocinio.md) |
| 2026-12-03 | Prévia local de Transparência reúne duas referências de utilidade pública e o comunicado do Esporte Cidadão 2026, com acesso por Sobre | [TASK-032](tasks/TASK-032-transparencia.md) · [REV-030](reviews/REV-030-transparencia.md) |
| 2026-12-03 | Host canônico atualizado para `https://aceffut.epmdevtech.com.br` em SSG, `ShareButtons`, docs e navegação React, com QA validada em builds público e `prototype` e G5 aprovado | [TASK-033](tasks/TASK-033-host-canonico-metadados.md) · [REV-031](reviews/REV-031-host-canonico-metadados.md) |
| 2026-12-03 | Home mostra a notícia mais recente do catálogo elegível e oferece acesso direto a Conquistas quando o acervo está disponível | [TASK-034](tasks/TASK-034-destinos-editoriais-da-home.md) · [REV-032](reviews/REV-032-destinos-editoriais-da-home.md) |
| 2026-12-03 | Regressão integrada dos builds em Docker. A asserção da 404 passou nos dois modos e a galeria passou no reteste isolado após timeout na rodada concorrente | [TASK-035](tasks/TASK-035-regressao-integrada.md) · [REV-033](reviews/REV-033-regressao-integrada.md) |
| 2026-12-03 | G5 aprovado para a regressão integrada local e TASK-035 concluída | [Parecer G5 da REV-033](reviews/REV-033-regressao-integrada.md#parecer-g5) |
| 2026-12-03 | Checklist do candidato público 1.0.0 preparado com matriz de escopo, evidência do artefato e pendências de publicação | [TASK-036](tasks/TASK-036-preparacao-candidato-release.md) · [REV-034](reviews/REV-034-preparacao-candidato-release.md) |
| 2026-12-03 | G5 aprovado para a preparação documental do candidato 1.0.0 e TASK-036 concluída | [Parecer G5 da REV-034](reviews/REV-034-preparacao-candidato-release.md#parecer-g5) |
| 2026-12-03 | Registrados 20 pareceres G5 e os dois aceites adicionais de Galeria e Apoiadores para o recorte local do candidato 1.0.0 | [Registro de pareceres](.sdd/28-pareceres-candidato-publico.md) |
| 2026-12-03 | Registrada a autorização da Aceffut para uso público das fotografias do Hero e de Sobre | [REV-011](reviews/REV-011-hero-navegacao.md) · [REV-012](reviews/REV-012-sobre-aceff.md) |
| 2026-12-03 | Confirmados para publicação o atendimento de 5 a 17 anos e as seis categorias de formação exibidas na Home | [REV-011](reviews/REV-011-hero-navegacao.md) |
| 2026-12-03 | Licença MIT definida para o código-fonte e a documentação de autoria da EPMDEVTECH | [LICENSE](LICENSE) · [Checklist do candidato](docs/RELEASE-1.0.0-CANDIDATO.md#4-checklist-antes-da-publicação) |
| 2026-12-03 | LCP móvel da TASK-005 revalidado. Ajuste local adicionou variante intermediária para a foto do Hero. CI e Quality confirmados para a versão integrada do refinamento | [REV-004](reviews/REV-004-identidade-visual-aceff.md#revalidação-do-candidato-local-em-2026-12-03) |
| 2026-12-03 | Elessandro / EPMDEVTECH aprovou o G5 do ajuste local da fotografia do Hero da TASK-005 | [Parecer do ajuste](reviews/REV-004-identidade-visual-aceff.md#aceite-g5-do-ajuste-da-fotografia-em-2026-12-03) |
| 2026-12-03 | CA-07 da TASK-005 validado com cinco medições móveis diretas no Chromium, com mediana de 1,556 s no build ajustado | [Comparação](reviews/REV-004-identidade-visual-aceff.md#verificação-direta-do-ca-07-em-2026-12-03) |
| 2026-12-03 | TASK-005 concluída e SPEC-002 verificada após CI e Quality passarem em `1d8b6be` na `develop` | [REV-004](reviews/REV-004-identidade-visual-aceff.md#verificação-do-sha-enviado-para-develop) |
| 2026-12-03 | Publicado `a27de4d` no Worker pelo Wrangler após CI e Quality verdes em `develop` e `main`. TASK-020 concluída e conteúdo público verificado | [TASK-020](tasks/TASK-020-publicacao-conteudo.md#publicação-e-verificação-final-em-2026-12-03) |
| 2026-12-03 | TASK-020 conferida no domínio público e no Worker local. O candidato passou no emulador e a verificação após publicação permanece pendente | [TASK-020](tasks/TASK-020-publicacao-conteudo.md#verificação-de-2026-12-03) |
| 2026-12-04 | CTA comercial de Apoiadores, links de Notícias e atalho do FAQ atualizados e validados localmente. G5 em aberto | [REV-035](reviews/REV-035-ctas-navegacao.md) |
| 2026-12-04 | G5 aprovado para a navegação e os CTAs em `b0d4195`. TASK-037 concluída | [Parecer G5](reviews/REV-035-ctas-navegacao.md#parecer-g5) |
| 2026-12-04 | Faixa de indicadores e apresentação institucional da Home implementadas e validadas localmente. G5 em aberto | [REV-036](reviews/REV-036-apresentacao-institucional-home.md) |
| 2026-12-04 | Conquistas e registro social histórico incluídos na prévia da Home e validados nos dois builds. G5 em aberto | [REV-037](reviews/REV-037-autoridade-esportiva-home.md) |
| 2026-12-04 | G5 aprovado para a prévia da Home em `66ee24e` e TASK-039 concluída | [Parecer G5](reviews/REV-037-autoridade-esportiva-home.md#parecer-g5) |
| 2026-12-04 | Notícias, galeria e apoiadores integrados à Home. A referência de imprensa está na listagem de Notícias | [TASK-040](tasks/TASK-040-noticias-galeria-apoiadores-home.md) · [REV-038](reviews/REV-038-noticias-galeria-apoiadores-home.md) |
| 2026-12-04 | G5 aprovado para `710cb6f` e TASK-040 concluída | [Parecer G5](reviews/REV-038-noticias-galeria-apoiadores-home.md#parecer-g5) |
| 2026-12-04 | Consulta de matrícula consolidada, com rotas diretas, FAQ atualizado e resumo dos polos na Home | [TASK-041](tasks/TASK-041-refinamento-matriculas.md) · [REV-039](reviews/REV-039-refinamento-matriculas.md) |
| 2026-12-04 | G5 aprovado para `7f19ad2` e TASK-041 concluída | [Parecer G5](reviews/REV-039-refinamento-matriculas.md#parecer-g5) |
| 2026-12-04 | Apoiadores apresenta marcas confirmadas, dois registros históricos autorizados e contato com mensagem para empresas | [TASK-042](tasks/TASK-042-jornada-patrocinio.md) · [REV-040](reviews/REV-040-jornada-patrocinio.md) |
| 2026-12-04 | G5 aprovado para `5a3e6b1` e TASK-042 concluída | [Parecer G5](reviews/REV-040-jornada-patrocinio.md#parecer-g5) |
| 2026-12-04 | Navegação global acompanha a disponibilidade de Conquistas. O rodapé separa referências e aviso de prévia. Ajustes editoriais em Sobre, Formação e links contextuais | [TASK-043](tasks/TASK-043-navegacao-consistencia-editorial.md) · [REV-041](reviews/REV-041-navegacao-consistencia-editorial.md) |
| 2026-12-04 | A capa da notícia na Home se aproxima do título no mobile, o destaque esportivo cabe em uma linha a 768 px e os filtros de Notícias medem 44 px | [TASK-044](tasks/TASK-044-refinamento-visual-responsivo.md) · [REV-042](reviews/REV-042-refinamento-visual-responsivo.md) |
| 2026-12-04 | G5 aprovado para `1578e2a` e TASK-044 concluída | [Parecer G5](reviews/REV-042-refinamento-visual-responsivo.md#parecer-g5) |
| 2026-12-05 | Corrigida a duplicação de meta description no HTML estático e verificados os builds público e de prévia. G5 em aberto | [REV-043](reviews/REV-043-regressao-tecnica-refinamento.md) |
| 2026-12-05 | G5 aprovado para `d426a3f` e TASK-045 concluída | [Parecer G5](reviews/REV-043-regressao-tecnica-refinamento.md#parecer-g5) |
| 2026-12-05 | G5 aprovado para a apresentação institucional e a navegação global. TASK-038 e TASK-043 concluídas | [REV-036](reviews/REV-036-apresentacao-institucional-home.md#parecer-g5) · [REV-041](reviews/REV-041-navegacao-consistencia-editorial.md#parecer-g5) |
| 2026-12-07 | `develop` promovida a `main` por fast-forward de `a27de4d` para `fc380ad` (25 commits, TASK-037 a TASK-045), com tag `v1.0.0`. Produção no Worker ainda em `a27de4d` até deploy | [Checklist do candidato](docs/RELEASE-1.0.0-CANDIDATO.md) |
| 2026-12-07 | CD automatizado: todo push em `main` executa CI + Quality e publica no Worker somente se ambos passarem. Requer o secret `CLOUDFLARE_API_TOKEN` e a variável `CLOUDFLARE_ACCOUNT_ID` | [DEPLOYMENT](docs/DEPLOYMENT.md#cloudflare) · [deploy.yml](.github/workflows/deploy.yml) |

| 2026-12-13 | SPEC-043 aprovada e candidato local de Formação e Hero encaminhado a G5. | [REV-044](reviews/REV-044-evolucao-cromatica-aceffut.md) |
| 2026-12-13 | Aceite visual da SPEC-043 registrado após conferência do container. Orca validou os anúncios da Home e de Formação. Parecer independente de código pendente. | [REV-044](reviews/REV-044-evolucao-cromatica-aceffut.md#parecer-g5) |
| 2026-12-13 | Parecer independente da SPEC-043 favorável. Build público e dry-run verificados para a preparação da release. | [REV-044](reviews/REV-044-evolucao-cromatica-aceffut.md#parecer-g5) · [Checklist da release](docs/RELEASE-SPEC-043-CANDIDATO.md) |
| 2026-12-13 | G5 aprovado para o candidato local da SPEC-043. TASK-046 e TASK-047 concluídas. Release em preparação. | [REV-044](reviews/REV-044-evolucao-cromatica-aceffut.md#parecer-g5) · [Checklist da release](docs/RELEASE-SPEC-043-CANDIDATO.md) |
| 2026-12-13 | Baseline da Hero registrado e discovery do redesign com geometria tática encaminhado ao G1. | [DISC-040](specs/DISC-040-hero-geometria-tatica.md) · [Baseline visual e de desempenho](docs/audits/hero-tactical-geometry/README.md) |
| 2026-12-13 | Elessandro / EPMDEVTECH aprovou o discovery da Hero com geometria tática. | [DISC-040](specs/DISC-040-hero-geometria-tatica.md#aprovação-g1) |
| 2026-12-13 | Prévia de design da Hero apresentada ao G2 com a composição da referência e os ensaios responsivos. | [DESIGN-040](specs/DESIGN-040-hero-geometria-tatica.md#aprovação-g2) · [Evidências](docs/audits/hero-tactical-geometry/design-review/README.md) |
| 2026-12-13 | Elessandro / EPMDEVTECH aprovou o G2 da Hero com geometria tática. SPEC-044 segue para G3. | [DESIGN-040](specs/DESIGN-040-hero-geometria-tatica.md#aprovação-g2) · [SPEC-044](specs/SPEC-044-hero-geometria-tatica.md#aprovação-g3) |
| 2026-12-13 | G3 da SPEC-044 aprovado por Elessandro / EPMDEVTECH. TASK-048 em implementação. | [SPEC-044](specs/SPEC-044-hero-geometria-tatica.md#aprovação-g3) · [TASK-048](tasks/TASK-048-hero-geometria-tatica.md) |
| 2026-12-13 | Hero com geometria tática implementada. G4 validado e candidato local encaminhado ao G5. | [REV-045](reviews/REV-045-hero-geometria-tatica.md) |
| 2026-12-14 | Baseline de Scroll Reveal consolidado nas oito rotas do build público local e recorte do piloto proposto para G1. | [DISC-041](specs/DISC-041-scroll-reveal.md) · [Auditoria](docs/audits/scroll-reveal/README.md) |
| 2026-12-14 | Elessandro / EPMDEVTECH aprovou o G1 do Scroll Reveal, com piloto na Home e proteção para a ausência da API de interseção. | [Aprovação G1](specs/DISC-041-scroll-reveal.md#7-aprovação-g1) |
| 2026-12-14 | Design do piloto de Scroll Reveal e proposta de controlador nativo apresentados para revisão G2. | [DESIGN-041](specs/DESIGN-041-scroll-reveal.md) · [ADR-0004](adr/0004-sistema-de-movimento.md) |
| 2026-12-14 | Elessandro / EPMDEVTECH aprovou o G2, incluindo a integração nativa. A especificação do piloto segue para G3. | [Aprovação G2](specs/DESIGN-041-scroll-reveal.md#6-aprovação-g2) · [SPEC-045](specs/SPEC-045-piloto-scroll-reveal.md) |
| 2026-12-14 | Elessandro / EPMDEVTECH aprovou o G3 do piloto e foi aberta a TASK-049. | [Aprovação G3](specs/SPEC-045-piloto-scroll-reveal.md#8-aprovação-g3-e-rastreabilidade) · [TASK-049](tasks/TASK-049-piloto-scroll-reveal.md) |
| 2026-12-14 | Piloto de Scroll Reveal e proteção dos observadores implementados e validados nos dois builds. G5 em revisão. | [REV-046](reviews/REV-046-piloto-scroll-reveal.md) · [Evidências G4](docs/audits/scroll-reveal/implementation-review/README.md) |
| 2026-12-14 | Mapa de Scroll Reveal para as demais seções da Home e rotas do catálogo submetido à revisão de design. | [DESIGN-042](specs/DESIGN-042-expansao-scroll-reveal.md) |
| 2026-12-14 | Elessandro / EPMDEVTECH aprovou o mapa da expansão. A SPEC-046 foi submetida ao G3 com o ajuste visual de Apoiadores e Equipe. | [DESIGN-042](specs/DESIGN-042-expansao-scroll-reveal.md) · [SPEC-046](specs/SPEC-046-expansao-scroll-reveal.md) |
| 2026-12-14 | Elessandro / EPMDEVTECH aprovou a SPEC-046 e o adendo de Apoiadores e Equipe. A TASK-050 foi registrada com dependência do G5 do piloto. | [Aprovação G3](specs/SPEC-046-expansao-scroll-reveal.md#8-aprovação-g3) · [TASK-050](tasks/TASK-050-expansao-scroll-reveal.md) |
| 2026-12-14 | Corrigidos os achados do piloto em fragmentos e falhas de observação. A prévia foi atualizada e o revisor independente emitiu parecer favorável. | [REV-046](reviews/REV-046-piloto-scroll-reveal.md) · [Reteste G5](docs/audits/scroll-reveal/implementation-review/reteste-g5.json) |
| 2026-12-14 | Elessandro / EPMDEVTECH aprovou o G5 do piloto e liberou a expansão. | [REV-046](reviews/REV-046-piloto-scroll-reveal.md) · [TASK-050](tasks/TASK-050-expansao-scroll-reveal.md) |
| 2026-12-14 | Scroll Reveal aplicado ao catálogo da SPEC-046 com o controlador do piloto. O candidato foi registrado para revisão. | [REV-047](reviews/REV-047-expansao-scroll-reveal.md) · [Evidências](docs/audits/scroll-reveal/expansion-review/README.md) |
| 2026-12-14 | Corrigidos os achados de observação, foco e primeira dobra. A revisão independente foi favorável e o container de prévia serve o build corrigido da REV-047. | [Parecer](reviews/REV-047-expansao-scroll-reveal.md#candidato-corrigido-e-parecer-independente) · [Container](docs/audits/scroll-reveal/expansion-review/g5/container.json) |
| 2026-12-14 | Elessandro / EPMDEVTECH aprovou o G5 da expansão. A verificação final do candidato corrigido encerrou a TASK-050 e verificou a SPEC-046. | [REV-047](reviews/REV-047-expansao-scroll-reveal.md#g5) · [Reteste](docs/audits/scroll-reveal/expansion-review/g5/reteste.json) |
| 2026-12-14 | A Hero e o Scroll Reveal integrados foram enviados para `develop` em `ce799c5`. CI e os dois jobs de navegador passaram. A revisão independente da Hero foi favorável ao candidato integrado. | [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49409126183) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49409126079) · [REV-045](reviews/REV-045-hero-geometria-tatica.md) |
| 2026-12-15 | Elessandro / EPMDEVTECH aprovou o G5 da Hero em `ce799c5`. A TASK-048 foi concluída e a SPEC-044 foi verificada. | [REV-045](reviews/REV-045-hero-geometria-tatica.md#aceite-g5) |
| 2026-12-15 | Elessandro / EPMDEVTECH autorizou a publicação da versão 1.1.0. O Wrangler publicou `44276c8` no Worker e as verificações públicas e o fluxo de Matrículas passaram. | [Release 1.1.0](docs/RELEASE-1.1.0-CANDIDATO.md#após-a-publicação) |
| 2026-12-16 | Cabeçalho adaptativo com efeito fosco e acabamento dourado implementado e verificado; G5 aprovado por Elessandro / EPMDEVTECH. | [REV-048](reviews/REV-048-cabecalho-adaptativo.md) · [TASK-051](tasks/TASK-051-cabecalho-adaptativo.md) |
| 2026-12-16 | Elessandro / EPMDEVTECH aprovou o G1 do rodapé editorial. O design foi submetido à revisão G2. | [DISC-043](specs/DISC-043-rodape-editorial.md#aprovação-g1) · [DESIGN-044](specs/DESIGN-044-rodape-editorial.md) |
| 2026-12-16 | Elessandro / EPMDEVTECH aprovou o G2 do rodapé editorial. A SPEC-048 foi submetida ao G3 com as opções de movimento. | [DESIGN-044](specs/DESIGN-044-rodape-editorial.md#aprovação-g2) · [SPEC-048](specs/SPEC-048-rodape-editorial.md#decisão-de-escopo-para-g3) |
| 2026-12-16 | Elessandro / EPMDEVTECH aprovou a SPEC-048 com reveal seletivo para os grupos e o divisor elegíveis do rodapé. | [SPEC-048](specs/SPEC-048-rodape-editorial.md#decisão-de-escopo-para-g3) · [TASK-052](tasks/TASK-052-rodape-editorial.md) |
| 2026-12-16 | Rodapé editorial implementado com reveal seletivo e QA local concluída no recorte. Candidato encaminhado ao G5. | [REV-049](reviews/REV-049-rodape-editorial.md) |
| 2026-12-16 | Escudo circular da navbar aplicado ao rodapé na prévia local, atendendo à condição de aceite visual de Elessandro / EPMDEVTECH. | [REV-049](reviews/REV-049-rodape-editorial.md#ajuste-e-aceite-visual-do-escudo) |
| 2026-12-16 | Elessandro / EPMDEVTECH aprovou o G1 da grade editorial de Notícias. O estudo visual foi submetido ao G2. | [DISC-044](specs/DISC-044-grade-editorial-noticias.md#aprovação-g1) · [DESIGN-045](specs/DESIGN-045-grade-editorial-noticias.md#estudo-visual-para-g2) |
| 2026-12-16 | Elessandro / EPMDEVTECH aprovou o G2 da grade editorial de Notícias após revisar o estudo no localhost. A especificação foi submetida ao G3. | [DESIGN-045](specs/DESIGN-045-grade-editorial-noticias.md#aprovação-g2) · [SPEC-049](specs/SPEC-049-grade-editorial-noticias.md#submissão-ao-g3) |
| 2026-12-16 | Elessandro / EPMDEVTECH aprovou a SPEC-049. A listagem funcional de Notícias foi implementada, verificada no público e na prévia e recebeu atualização no localhost para revisão G5. | [SPEC-049](specs/SPEC-049-grade-editorial-noticias.md#submissão-ao-g3) · [REV-050](reviews/REV-050-grade-editorial-noticias.md) |
| 2026-12-16 | Elessandro / EPMDEVTECH aprovou os gates G1, G2 e G3 da linha do tempo de Notícias. O candidato verificado no G4 passou a servir `/noticias` no localhost. | [SPEC-050](specs/SPEC-050-linha-do-tempo-noticias.md) · [REV-051](reviews/REV-051-linha-do-tempo-noticias.md) |
| 2026-12-16 | Elessandro / EPMDEVTECH aprovou o G5 do candidato local da linha do tempo de Notícias. | [REV-051](reviews/REV-051-linha-do-tempo-noticias.md) · [TASK-054](tasks/TASK-054-linha-do-tempo-noticias.md) |
| 2026-12-17 | Parecer de código do rodapé editorial registrado para `0d178da`, com regressão no candidato integrado `bbbc923`. | [REV-049](reviews/REV-049-rodape-editorial.md#parecer-de-código-em-17122026) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou o G5 do rodapé editorial. TASK-052 concluída e SPEC-048 verificada. | [REV-049](reviews/REV-049-rodape-editorial.md#aceite-g5) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou o G1 do sistema fotográfico. O comparativo da galeria e a proposta de acabamento global foram submetidos ao G2. | [DISC-046](specs/DISC-046-sistema-fotografico.md#aprovação-g1) · [DESIGN-047](specs/DESIGN-047-sistema-fotografico.md#estudo-visual-para-g2) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou o G2 do sistema fotográfico. A SPEC-051 foi submetida ao G3 com etapas de piloto e aplicação global. | [DESIGN-047](specs/DESIGN-047-sistema-fotografico.md#aprovação-g2) · [SPEC-051](specs/SPEC-051-sistema-fotografico.md#submissão-ao-g3) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou a SPEC-051 no G3. O piloto da galeria e a aplicação global passaram pela verificação técnica e foram encaminhados ao G5. | [REV-052](reviews/REV-052-sistema-fotografico.md) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou o G5 do sistema fotográfico. TASK-055 e TASK-056 concluídas e SPEC-051 verificada. | [REV-052](reviews/REV-052-sistema-fotografico.md#aceite-g5) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou os gates do redesign de Sobre, incluindo o G5 após o QA local. TASK-057 concluída. | [SPEC-052](specs/SPEC-052-redesign-sobre.md) · [REV-053](reviews/REV-053-redesign-sobre.md#aceite-g5) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou G1, G2 e G3 de Atuação e Patrocínio em Apoiadores. O candidato local passou pelo G4 e segue para G5. | [SPEC-053](specs/SPEC-053-redesign-apoiadores.md) · [REV-054](reviews/REV-054-redesign-apoiadores.md) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou o G5 do redesign de Apoiadores. TASK-058 concluída e SPEC-053 verificada. | [REV-054](reviews/REV-054-redesign-apoiadores.md#aceite-g5) |
| 2026-12-17 | O candidato integrado com Apoiadores passou em CI e Quality na `develop` em `1cb5dff`, após ajuste nas regressões de Sobre e do Hero. | [TASK-058](tasks/TASK-058-redesign-apoiadores.md#handoff-da-integração) · [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50167898837) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50167898921) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou o G5 da grade de Notícias em `1cb5dff`. O candidato foi promovido à `main` por fast-forward de `f1316fe` para `1cb5dff`. | [REV-050](reviews/REV-050-grade-editorial-noticias.md#aceite-g5) · [Workflow da main](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50171220858) |
| 2026-12-17 | CI e as duas matrizes do Quality passaram em `main` para `1cb5dff`. O deploy automático falhou porque o Wrangler não recebeu `CLOUDFLARE_API_TOKEN`. Antes dessa etapa, o Worker e o domínio canônico já serviam JS e CSS iguais aos do build público integrado e retornavam HTTP 200 em Sobre, Apoiadores e Notícias. A versão ativa do Worker não foi identificada nessa consulta HTTP. | [Execução](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50171220858) · [Deploy](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50171220858/job/154724493243) |
| 2026-12-17 | O candidato local das correções da Home passou no G4. O detector padrão passou de cinco a zero findings em `/`. G5 pendente. | [REV-055](reviews/REV-055-impeccable-home.md) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou o G5 das correções da Home. TASK-059 concluída e SPEC-054 verificada. | [REV-055](reviews/REV-055-impeccable-home.md#aceite-g5) |
| 2026-12-17 | O candidato local de visibilidade das fotos e marcas passou no G4. A Home passou de seis a zero ocorrências `buried-raster` e segue para G5. | [REV-056](reviews/REV-056-visibilidade-imagens-home.md) |
| 2026-12-17 | Elessandro / EPMDEVTECH aprovou o G5 da visibilidade de fotos e marcas e autorizou o commit. A auditoria das rotas públicas confirmou zero ocorrências `buried-raster`. | [REV-056](reviews/REV-056-visibilidade-imagens-home.md#aceite-g5) |
| 2026-12-17 | Abertura institucional da Home implementada e validada no G4, com 16 testes direcionados aprovados e evidência visual nos dois viewports. G5 pendente. | [REV-057](reviews/REV-057-brand-preloader.md) |
| 2026-12-18 | Navegação global unificada implementada localmente na develop, com Limelight desktop, modal mobile e preservação do cabeçalho adaptativo. | [SPEC-057](specs/SPEC-057-navegacao-unificada.md) · [REV-058](reviews/REV-058-navegacao-unificada.md) |
| 2026-12-18 | Sistema tipográfico global implementado localmente com Barlow Condensed 700/800 e Source Sans 3 Variable 400–700, tokens globais, preloads e medida de leitura. G4 concluído; G5 pendente. | [SPEC-058](specs/SPEC-058-sistema-tipografico-global.md) · [TASK-063](tasks/TASK-063-tipografia-global.md) · [REV-059](reviews/REV-059-tipografia-global.md) |
| 2026-12-18 | Elessandro / EPMDEVTECH aprovou o G5 do sistema tipográfico global e autorizou commit, push e merge na `main`. TASK-063 concluída. | [REV-059](reviews/REV-059-tipografia-global.md#aceite-g5) |

---

## Como atualizar este arquivo

1. A mudança precisa estar coberta por uma SPEC aprovada ou por uma tarefa de manutenção documental.
2. Atualize apenas as seções afetadas.
3. Registre a linha no **Histórico de Atualizações** com data e evidência.
4. Se a mudança for arquitetural, crie ou atualize a ADR correspondente **antes** de refletir aqui.

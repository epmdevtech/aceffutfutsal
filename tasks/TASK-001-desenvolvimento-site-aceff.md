# TASK-001 — Desenvolvimento do Site Institucional e Blog Estático ACEFF Futsal

```yaml
id: TASK-001
spec: SPEC-001
status: done
owner: EPMDEVTECH
created: 2026-11-23
updated: 2026-11-24
```

---

## 1. Objetivo da Tarefa

Executar o planejamento, estruturação, implementação, testes automatizados e documentação técnica do site institucional da ACEFF Futsal com blog estático pré-renderizado, seguindo o padrão arquitetural aprovado na SPEC-001 e Prompt Master.

## 2. Escopo

- Auditoria e otimização das fotografias reais de `/home/elessandro/Imagens/aceffutsal`.
- Configuração do projeto com React 19, TypeScript, Vite, Tailwind CSS 4, Lucide React, Motion e porta estrita 5219.
- Desenvolvimento de todos os componentes e seções do site institucional.
- Implementação do blog estático com Markdown, frontmatter com Zod e pré-renderização de HTML (SSG) no build.
- Implementação de testes unitários com Vitest e testes E2E com Playwright.
- Configuração de containerização com Docker e Docker Compose.
- Criação dos workflows de CI/CD para GitHub Actions (`ci.yml`, `quality.yml`, `deploy.yml`).
- Atualização e criação da documentação técnica e operacional (`docs/`).

## 3. Passos de Execução

1. [x] **Auditoria de Imagens**: Inspecionar e catalogar fotografias em `/home/elessandro/Imagens/aceffutsal`, gerando inventário e copiando/otimizando para `public/images/`.
2. [x] **Fundação do Projeto**: Criar `package.json`, configurar scripts, TypeScript strict, Vite (porta 5219), Tailwind CSS 4 e estrutura modular `src/`. O roteiro original previa shadcn/Radix. Elessandro / EPMDEVTECH aceitou em 2026-11-23 os controles nativos entregues e verificados com o Orca.
3. [x] **Componentes & Seções Institucionais**: Implementar Header, Hero, Sobre, Formação, Metodologia, Competições, Atletas, Galeria com Lightbox e filtros, Patrocinadores, Formulário de Interesse (WhatsApp), FAQ, Localização e Footer.
4. [x] **Blog Estático & SSG**: Implementar leitor de Markdown, validador Zod, listagem, página individual e script de pré-renderização estática de HTML no build com metadados SEO/OG/Schema.
5. [x] **Testes Automatizados**: Escrever testes com Vitest (schemas, utilitários) e testes E2E com Playwright (viewports responsivos, navegação, lightbox, form e blog).
6. [x] **Infraestrutura**: Configurar `Dockerfile`, `docker-compose.yml`, `wrangler.jsonc` para Cloudflare e workflows do GitHub Actions.
7. [x] **Documentação & Handoff**: Elaborar `docs/ARCHITECTURE.md`, `docs/EDITORIAL_WORKFLOW.md`, `docs/DEPLOYMENT.md`, `docs/CONTENT_GUIDE.md`, atualizar `PROJECT.md` e gerar relatório de entrega.

## 4. Critérios de Aceite Herdados da SPEC-001

- [x] CA-01: `pnpm build` conclui sem erros.
- [x] CA-02: HTML pré-renderizado em `dist/noticias/:slug/index.html` com texto e meta tags.
- [x] CA-03: Vitest aprovou 40 testes em seis arquivos, com cobertura direta dos schemas Zod de frontmatter, formulário e galeria. [TASK-004](TASK-004-cobertura-schemas-zod.md) · [REV-003](../reviews/REV-003-cobertura-schemas-zod.md)
- [x] CA-04: Playwright E2E aprovado 100%.
- [x] CA-05: `sitemap.xml` gerado automaticamente.
- [x] CA-06: Docker Compose executa na porta 5219.
- [x] CA-07: Fatos não confirmados mantidos sob sinalização ou canais de contato.

## Handoff — 2026-11-23 — TASK-001

```yaml
task: TASK-001
spec: SPEC-001
from: Codex
to: responsável técnico
state: bloqueada
```

### Feito

- Conferida a implementação em andamento na branch `develop`.
- `pnpm test` passou com 20 testes em 5 arquivos. `pnpm typecheck` passou.
- `pnpm lint` falhou porque o ESLint 9 não encontrou `eslint.config.*`.

### Não feito / pendente

- Build, E2E, QA de interface, Docker e CI/CD ainda precisam de verificação.
- O `PROJECT.md` registra ausência de código, mas o diretório `src/` já contém a aplicação. A reconciliação documental está pendente.

### Decisões tomadas

- Continuação da implementação condicionada ao registro do design aprovado, conforme G2 em `standards/quality-gates.md`. Há registro de aprovação de DISC-001 e SPEC-001.

### Risco e decisões abertas

- Existe um `dist/` de sessão anterior. Seus arquivos não comprovam que o código atual gera o mesmo resultado.

### Próximo passo

- Localizar o design aprovado ou submeter o DESIGN-001 à aprovação humana antes de retomar a implementação.

### Arquivos tocados

- Esta TASK, para registrar QA e handoff.

## Handoff de retomada — 2026-11-23 — TASK-001

```yaml
task: TASK-001
spec: SPEC-001
from: Codex
to: responsável técnico
state: bloqueada
```

### Feito

- Preparado o [DESIGN-001](../specs/DESIGN-001-site-institucional.md) a partir do discovery, da SPEC e de uma inspeção estática da interface local. O documento está em revisão humana.

### Pendente

- Aprovação humana do G2 e reconciliação da declaração sobre ausência de código no `PROJECT.md` com a aplicação existente em `src/`.
- Lint, build, E2E, QA manual, Docker e CI/CD continuam pendentes conforme o handoff anterior.

### Decisões e riscos

- O DESIGN-001 propõe encaminhar ao perfil institucional quando o número oficial estiver indisponível. A inspeção encontrou um número de exemplo no fallback de `EnrollmentSection.tsx`, que pode direcionar dados do formulário a um destinatário sem confirmação.
- O lightbox local reconhece setas e `Esc`. A inspeção não encontrou gerenciamento do foco inicial, contenção do `Tab` ou retorno à miniatura. O DESIGN-001 descreve os três comportamentos para o QA.

### Próximo passo

- Registrar nome e data da aprovação do DESIGN-001 e tratar a divergência do `PROJECT.md` antes de retomar a implementação.

### Arquivos tocados

- `specs/DESIGN-001-site-institucional.md`
- `tasks/TASK-001-desenvolvimento-site-aceff.md`


## Handoff de entrega — 2026-11-23 — TASK-001

```yaml
task: TASK-001
spec: SPEC-001
from: Codex
to: responsável técnico
state: parcial
```

### Feito

- Aprovação humana do [DESIGN-001](../specs/DESIGN-001-site-institucional.md) registrada e vinculada à SPEC.
- Home, notícias, campeonatos, galeria acessível por teclado e interesse em matrícula com fallback para o Instagram. Matérias com resultados ou citações pendentes continuam como rascunhos.
- Containerização, workflows de CI/QA/deploy e documentação técnica, editorial e operacional adicionados. O serviço web ficou disponível em `http://localhost:5219/` com atualização ao vivo.
- [REV-001](../reviews/REV-001-site-institucional.md) preparado para a revisão independente.

### Evidências de QA

| Verificação | Resultado |
| --- | --- |
| `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm test` | Sem falhas. Vitest com 20 testes em 5 arquivos |
| `pnpm build` | Quatro rotas pré-renderizadas, sitemap e robots.txt. Notícias de rascunho excluídas do HTML e do bundle |
| Playwright com destino WhatsApp sintético | 55 testes passaram em cinco larguras. A navegação para o WhatsApp foi interceptada |
| `docker compose run --build --rm e2e` | 55 testes passaram em cinco larguras. Cenário sem número oficial confirmou o link institucional |
| `docker compose up --build -d web` | HTTP 200 na porta 5219. Chromium carregou o hero e conectou ao WebSocket do Vite |
| Conferência visual e reflow | Home inspecionada em 390 e 1366 px. Larguras 320, 390 e 1366 px sem overflow horizontal. Modo de movimento reduzido confirmou rolagem sem animação |
| Workflows GitHub | YAML dos três workflows validado localmente. Execução remota e deploy pendentes |

### Pendente e decisões abertas

- G5 independente, auditoria manual de leitor de tela e contraste e medição padronizada do LCP.
- A etapa de fundação menciona shadcn/Radix. A interface usa controles nativos e bibliotecas previstas na SPEC, incluindo o diálogo nativo para o lightbox. A decisão sobre essa menção no roteiro fica com o responsável técnico.
- Número oficial de WhatsApp e validação institucional dos rascunhos de competições.
- O domínio Caddy está registrado, mas o teste local na porta 80 não conectou. A porta direta 5219 foi verificada.

### Próximo passo

- Revisar a interface em `http://localhost:5219/` e registrar o resultado independente em REV-001. Após o aceite, publicar pelo fluxo documentado.

### Arquivos tocados

- `src/`, `scripts/`, `tests/` e configurações de build, Docker, Cloudflare e GitHub Actions.
- `specs/DESIGN-001-site-institucional.md`, `specs/SPEC-001-site-institucional.md`, `PROJECT.md`, `knowledge/stack.md`, esta TASK e `reviews/REV-001-site-institucional.md`.
- `docs/ARCHITECTURE.md`, `docs/EDITORIAL_WORKFLOW.md`, `docs/CONTENT_GUIDE.md` e `docs/DEPLOYMENT.md`.

## Handoff de QA — 2026-11-23 — TASK-001

- **Estado:** G5 pendente. CI e Quality verdes no commit `c86fc31` da `main`. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45304575512) e [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45304575551)
- **Feito:** troca para `develop`, auditorias Lighthouse no build de produção e conferência de teclado, árvore de acessibilidade e reflow. O contêiner temporário foi encerrado. O detalhe das medições está na [REV-001](../reviews/REV-001-site-institucional.md).
- **Pendente:** corrigir contraste, títulos e nomes acessíveis, investigar a variação do LCP móvel e verificar o fluxo com leitor de tela.
- **Próximo passo:** executar a [TASK-002](TASK-002-qa-desempenho-acessibilidade.md) e encaminhar as evidências para revisão independente.
- **Arquivos tocados:** `PROJECT.md`, `reviews/REV-001-site-institucional.md`, `tasks/TASK-002-qa-desempenho-acessibilidade.md` e esta TASK.

## Handoff de verificação — 2026-11-23 — TASK-001

- **Feito:** registrado o aceite humano dos controles nativos. As evidências da interface estão na [REV-001](../reviews/REV-001-site-institucional.md).
- **Pendente:** a conferência do CA-03 identificou cobertura unitária direta de Zod para frontmatter, cobertura E2E para o formulário e testes estruturais para a galeria. A TASK-001 segue em andamento até a correção e revisão da cobertura exigida.
- **Próximo passo:** executar a [TASK-004](TASK-004-cobertura-schemas-zod.md).
- **Arquivos tocados:** esta TASK, TASK-004, `PROJECT.md` e o checklist da release.

## Handoff de conclusão — 2026-11-24 — TASK-001

- **Estado:** concluída. Os sete critérios de aceite da SPEC-001 têm evidência registrada. O G5 do ajuste final foi aprovado por Elessandro / EPMDEVTECH para `6cf6cbe`. [REV-003](../reviews/REV-003-cobertura-schemas-zod.md)
- **Feito:** a TASK-004 completou a cobertura unitária do CA-03. O QA da interface e o dry-run da publicação estão registrados nas revisões anteriores. [REV-001](../reviews/REV-001-site-institucional.md) · [REV-002](../reviews/REV-002-wrangler-assets-estaticos.md)
- **Pendências e riscos:** validar CI e Quality para o SHA que entrar na `main`, confirmar licença e preparar o ambiente de produção antes do G6.
- **Próximo passo:** seguir o [checklist da release 1.0.0](../docs/RELEASE-1.0.0.md).
- **Arquivos tocados:** TASK-001, TASK-004, SPEC-001, REV-003, `PROJECT.md` e checklist da release.

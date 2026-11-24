# SPEC-001 — Site Institucional e Blog Estático ACEFF Futsal

```yaml
id: SPEC-001
title: Site Institucional e Blog Estático ACEFF Futsal
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-23
updated: 2026-11-24
related: [DISC-001, ADR-0001, ADR-0002]
```

---

## 1. Contexto e Problema

A ACEFF Futsal necessita de uma plataforma web completa para apresentar suas atividades, categorias de formação de atletas, comissão técnica, conquistas e parceiros em Toledo – PR. Além disso, precisa de um módulo de notícias e campeonatos atualizado semanalmente de forma estática, sem custos de infraestrutura de banco de dados e com excelente ranqueamento no Google.

## 2. Objetivo e Não-Objetivos

### Objetivos
- Desenvolver um site institucional responsivo, acessível e de alta performance utilizando fotografias reais auditadas da instituição.
- Implementar blog estático com geração de HTML pré-renderizado por notícia para compartilhamento social (WhatsApp, Facebook, X) e indexação por motores de busca.
- Disponibilizar canal de conversão para manifestação de interesse em matrícula direcionado para o WhatsApp oficial com mensagem estruturada.
- Configurar ambiente conteinerizado via Docker e pipeline completo de CI/CD com GitHub Actions para deploy na Cloudflare.

### Não-Objetivos
- Não criar painel administrativo (CMS), backend dinâmico ou banco de dados.
- Não processar matrículas diretamente ou realizar cobranças no site.
- Não inventar informações institucionais, horários, categorias ou resultados não confirmados.

## 3. Escopo e Fora de Escopo

### No Escopo
- Auditoria e otimização das fotografias reais de `/home/elessandro/Imagens/aceffutsal`.
- Seções do site:
  - Header responsivo com navegação semântica e menu mobile acessível por teclado.
  - Hero institucional de alto impacto com fotografia real e CTAs.
  - Sobre a ACEFF (história, idealizadores e proposta).
  - Formação Esportiva e Metodologia (valores, fundamentos, respeito e disciplina).
  - Competições e Campeonatos (estrutura para rodadas, fotos e torneios).
  - Atletas em Destaque e momentos de comemoração.
  - Galeria de Fotos categorizada com lightbox e suporte a teclado.
  - Patrocinadores e Apoiadores com estrutura visual digna e fallback textual.
  - Formulário de Interesse de Matrícula (React Hook Form + Zod) com redirecionamento para WhatsApp.
  - FAQ (Perguntas Frequentes) expansível com acordeão acessível.
  - Localização física (Toledo – PR) com botão de rota, copiar endereço e mapa integrado.
  - Footer com links, Instagram e créditos EPM DevTech.
- Blog Estático:
  - Rotas `/noticias`, `/noticias/:slug`, `/campeonatos`.
  - Conteúdo em Markdown com frontmatter validado via Zod.
  - Geração estática (SSG) de páginas HTML individuais no build.
  - Metadados SEO, Open Graph, Twitter Cards e Schema.org (`NewsArticle`, `SportsClub`).
  - Geração automática de `sitemap.xml` e `robots.txt`.
- Infraestrutura e Automação:
  - `wrangler.jsonc` para Cloudflare Workers & Static Assets.
  - `Dockerfile` e `docker-compose.yml` com serviços `web` (porta 5219), `e2e` e `preview`.
  - GitHub Actions Workflows: `ci.yml`, `quality.yml`, `deploy.yml`.
  - Documentação completa em `docs/`.

### Fora de Escopo
- Autenticação de usuários ou login de atletas.
- API REST/GraphQL de terceiros ou banco de dados relacional/NoSQL.
- Gestão de estoque de uniformes ou e-commerce.

## 4. Requisitos Funcionais

- **RF-01 (Navegação)**: O usuário deve poder navegar entre todas as seções e páginas tanto no desktop quanto no mobile.
- **RF-02 (Hero e Apresentação)**: Exibir fotografia real selecionada no hero com chamada institucional e CTAs.
- **RF-03 (Galeria Interativa)**: A galeria deve permitir filtrar por categorias (Jogos, Campeonatos, Comemorações, Institucional) e abrir imagem ampliada (lightbox) com suporte a navegação por setas e tecla Esc.
- **RF-04 (Formulário de Interesse)**: Validar campos obrigatórios (nome do responsável, nome do atleta, idade, telefone) e gerar link formatado do WhatsApp com número configurável via `VITE_WHATSAPP_NUMBER`.
- **RF-05 (Blog / Notícias)**: Listar notícias publicadas, permitir filtro por categoria, busca textual e visualização de notícia individual via `/noticias/:slug`.
- **RF-06 (SSG / Pré-renderização)**: O build de produção deve gerar arquivos HTML físicos em `dist/noticias/:slug/index.html` contendo o texto e metadados no corpo do HTML antes do JS.
- **RF-07 (SEO & Compartilhamento)**: Cada notícia deve fornecer botões de compartilhamento (WhatsApp, Facebook, X, Copiar Link) e tags Open Graph corretas com imagem de capa.
- **RF-08 (Localização)**: Disponibilizar botão para abrir rota no Google Maps e opção para copiar o endereço oficial: `Av. Egydio Gerônymo Munaretto, 4000 - Jardim Panorama, Toledo - PR, 85911-000, Brasil`.

## 5. Requisitos Não Funcionais

- **RNF-01 (Performance)**: Carregamento do LCP < 2.0s, otimização de imagens em WebP/responsivas, lazy loading fora da dobra.
- **RNF-02 (Acessibilidade)**: Conformidade com WCAG 2.1 AA (contraste semântico, foco visível, navegação por teclado, labels em formulários e atributos ARIA adequados).
- **RNF-03 (Responsividade)**: Adaptação consistente nos viewports 375px, 390px, 768px, 1366px e 1920px.
- **RNF-04 (Porta Local Estrita)**: O servidor de desenvolvimento deve rodar estritamente na porta 5219 (`strictPort: true`).
- **RNF-05 (Qualidade de Código)**: TypeScript em modo `strict`, ESLint e Prettier sem avisos/erros.
- **RNF-06 (Confiabilidade de CI)**: Pipeline no GitHub Actions deve validar lint, typecheck, vitest, build e testes E2E antes de autorizar deploy.

## 6. Critérios de Aceite Verificáveis

- **CA-01**: `pnpm build` conclui com sucesso sem erros de TypeScript ou bundle.
- **CA-02**: O diretório `dist/noticias/:slug/index.html` contém o título, resumo, metadados Open Graph e conteúdo do artigo em HTML puro (verificável via script ou `grep`).
- **CA-03**: Os testes unitários com Vitest cobrem schemas Zod de frontmatter, formulário e dados da galeria, com 100% de aprovação.
- **CA-04**: Os testes E2E com Playwright cobrem home, navegação, abertura do lightbox da galeria, preenchimento do formulário de interesse, página de notícias e rota individual com 100% de sucesso.
- **CA-05**: O arquivo `dist/sitemap.xml` é gerado contendo todas as URLs canônicas públicas e excluindo rascunhos.
- **CA-06**: O ambiente Docker (`docker compose up --build`) inicializa a aplicação na porta `5219`.
- **CA-07**: Nenhuma informação inventada sobre atletas ou títulos é exibida; dados pendentes estão sinalizados ou mantidos em canais de contato.

## 7. Rastreabilidade

- Discovery: [`DISC-001`](DISC-001-site-institucional.md)
- Design: [`DESIGN-001`](DESIGN-001-site-institucional.md)
- Arquitetura: [`ADR-0001`](../adr/0001-adotar-universal-sdd.md), [`ADR-0002`](../adr/0002-stack-frontend-ssg.md)
- Tarefa Principal: [`tasks/TASK-001-desenvolvimento-site-aceff.md`](../tasks/TASK-001-desenvolvimento-site-aceff.md)

## 8. Riscos e Dependências

- *Dependência*: Número de WhatsApp oficial da instituição para receber mensagens (mitigado com fallback documentado e variável de ambiente).
- *Risco de Fallback SPA no Cloudflare*: O fallback de SPA não deve sobrescrever páginas estáticas pré-renderizadas (mitigado com regras estritas de roteamento no Wrangler).

## 9. Verificação

- Elessandro / EPMDEVTECH aprovou a SPEC em 2026-11-23. Em 2026-11-24, o registro de QA dos critérios CA-01 a CA-07 e a aprovação humana do G5 para `6cf6cbe` completaram a verificação. [TASK-001](../tasks/TASK-001-desenvolvimento-site-aceff.md) · [REV-003](../reviews/REV-003-cobertura-schemas-zod.md)
- As evidências de interface e publicação local estão nas revisões anteriores. A validação remota do candidato e as pendências de produção constam no checklist de release. [REV-001](../reviews/REV-001-site-institucional.md) · [REV-002](../reviews/REV-002-wrangler-assets-estaticos.md) · [Release 1.0.0](../docs/RELEASE-1.0.0.md)

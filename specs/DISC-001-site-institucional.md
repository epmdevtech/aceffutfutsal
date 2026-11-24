# DISC-001 — Site Institucional e Blog Estático ACEFF Futsal

```yaml
id: DISC-001
title: Site Institucional e Blog Estático ACEFF Futsal
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-23
updated: 2026-11-23
related: [ADR-0002, SPEC-001]
```

---

## 1. Problema

A **ACEFF Futsal** (Toledo – PR) é uma instituição dedicada à formação esportiva e rendimento de atletas do futsal infantil e juvenil, mas atualmente possui sua presença digital restrita ao Instagram (@aceffutfutsal). A ausência de um site institucional próprio prejudica:
- A credibilidade e apresentação profissional diante de patrocinadores, pais e comunidade;
- A conversão organizada de novos alunos e atletas interessados;
- O registro estruturado e permanente de notícias, resultados, competições e galeria de fotos;
- A indexação orgânica e presença em motores de busca (SEO local e regional).

## 2. Contexto e Usuários

| Item | Descrição |
| --- | --- |
| **Pais e responsáveis** | Buscam informações confiáveis sobre a escolinha, metodologia de formação, localização dos treinos e canal direto para manifestar interesse de matrícula. |
| **Crianças e jovens atletas** | Querem ver suas equipes, fotos de partidas, conquistas e momentos de destaque. |
| **Apoiadores e patrocinadores** | Necessitam de exposição institucional digna e organizada de suas marcas em contrapartida ao apoio esportivo. |
| **Comunidade esportiva e imprensa local** | Acompanham resultados de campeonatos, notícias semanais e eventos da ACEFF. |
| **Equipe editorial EPM DevTech** | Necessita de um fluxo semanal ágil, seguro e sem custos recorrentes de banco de dados/CMS para publicar notícias e campeonatos via Markdown/Git. |

## 3. Tarefas Principais (Jobs To Be Done)

1. *Quando um pai/responsável busca uma escolinha de futsal em Toledo-PR*, ele quer conhecer a proposta formativa, endereço e canais de contato, para avaliar a matrícula do seu filho.
2. *Quando a ACEFF participa de uma rodada ou conquista um campeonato*, a equipe quer publicar a notícia e fotos no site, para valorizar os atletas e divulgar para a comunidade.
3. *Quando um patrocinador apoia a equipe*, ele quer ver sua marca exposta de forma profissional no portal da instituição.
4. *Quando um usuário navega no site pelo celular*, ele quer uma experiência fluida, rápida, acessível e com acesso imediato ao WhatsApp de atendimento.

## 4. Restrições

- **Sem CMS / Sem Backend / Sem Banco de Dados**: Toda a gestão de conteúdo deve ser estática, via Markdown com schema Zod e versionada no repositório Git.
- **Privacidade e Proteção de Menores**: Fotografias de crianças e adolescentes devem conter descrições respeitosas, sem exposição de dados pessoais sensíveis desnecessários.
- **Sem Informações Fictícias**: Dados de contato, valores, horários e resultados não confirmados devem ser expressamente marcados como provisórios ou omitidos.
- **Porta Local Estrita**: Porta `5219` registrada em `PORTS.md` e Caddyfile (`aceffutfutsal.localhost`).
- **Geração Estática Real (SSG)**: Páginas de notícias e institucionais devem ser entregues como arquivos HTML pré-renderizados com metadados e Open Graph completos antes da hidratação JS.

## 5. Métricas de Sucesso

| Métrica | Baseline | Alvo | Como medir |
| --- | --- | --- | --- |
| Performance Lighthouse | — | >= 90 em Mobile e Desktop | Lighthouse / Playwright audits |
| Acessibilidade WCAG | — | 2.1 Nível AA | Axe Core / Playwright |
| Tempo de Carregamento (LCP) | — | < 2.0s | Lighthouse |
| Cobertura de Testes | 0% | Testes unitários de schemas/utilitários e E2E nas rotas críticas | Vitest + Playwright |
| HTML Pré-renderizado | 0% | 100% das notícias com conteúdo no HTML cru | `curl` local / teste E2E |

## 6. Hipóteses

> ⚠️ Hipótese: O canal mais eficaz de conversão para novos alunos é o direcionamento de interesse estruturado para o WhatsApp da coordenação.
> Como validar: Formulário com mensagem pré-formatada acionando link `https://wa.me/...`.

## 7. Desconhecidos

- [ ] Número oficial de WhatsApp da ACEFF para receber as mensagens (configurável via `VITE_WHATSAPP_NUMBER`).
- [ ] Confirmação de lista formal de patrocinadores contratuais vigentes (seção de apoiadores estruturada com fallback textual).
- [ ] Horários e valores oficiais de treinos (mantidos sob solicitação direta via WhatsApp).

## 8. Escopo Inicial

**Dentro:**
- Site institucional one-page com seções: Hero, Sobre, Formação, Metodologia, Competições, Atletas em Destaque, Galeria de Fotos com filtros e Lightbox, Apoiadores, Formulário de Interesse (WhatsApp), FAQ, Localização com mapa, Footer.
- Módulo de Notícias / Blog Estático: listagem, filtros por categoria, busca, página individual por slug, metadados SEO/Open Graph/JSON-LD, geração estática real (SSG) de HTML.
- Módulo de Competições estruturado.
- Auditoria e otimização das fotografias reais de `/home/elessandro/Imagens/aceffutsal`.
- Pipeline CI/CD no GitHub Actions (lint, typecheck, vitest, build estático, playwright, deploy Cloudflare).
- Ambiente Docker (web, e2e, preview) e documentação completa.

**Fora:**
- CMS, painel administrativo web, banco de dados relacional ou NoSQL.
- Sistema de autenticação de usuários ou login de atletas.
- Gestão financeira, controle de mensalidades ou checkout de pagamentos.
- Matrículas com persistência em servidor próprio.

## 9. Aprovação (G1)

| Campo | Valor |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-11-23 |
| Observações | Escopo aprovado com base no Prompt Master do projeto. |

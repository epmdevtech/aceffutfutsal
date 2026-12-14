# DISC-040 — Hero com geometria tática de futsal

```yaml
id: DISC-040
title: Hero com geometria tática de futsal
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-13
created: 2026-12-13
updated: 2026-12-13
related: [DESIGN-040, SPEC-044, SPEC-009, SPEC-043, ADR-0002]
```

## Problema e usuários

A abertura da Home mostra o painel bordô e a foto da equipe com uma transição reta. Em telas de 320 × 568 e 1024 × 768, a foto vem primeiro e a ação de matrículas fica abaixo da primeira dobra. O redesign deve aproximar a composição da referência enviada e tornar a ação mais fácil de encontrar. Pais e responsáveis precisam entender rapidamente faixa etária, cidade e caminho de matrícula. Atletas e visitantes procuram se reconhecer na identidade esportiva e na fotografia real.

## Auditoria da implementação atual

| Área | Achado |
| --- | --- |
| Componente e pontos de entrada | `HomePage.tsx` renderiza `HeroSection.tsx` como primeira seção do `main`. O componente reúne foto, painel e faixa institucional de 5 a 17 anos e seis categorias. O pré-render usa a mesma árvore React. |
| Semântica | A foto com texto alternativo aparece primeiro no DOM. O painel contém identificação, um H1 em três linhas, descrição e o único link do Hero para `/matriculas`. A seta fica oculta para tecnologias assistivas. A apresentação institucional da Home começa após a faixa. |
| Stack | React 19, TypeScript e Vite 6. Tailwind 4 entra pelo plugin `@tailwindcss/vite` e por `@import 'tailwindcss'` em `globals.css`. Os tokens Tailwind estão em `@theme inline`. A referência a Astro no briefing diverge do checkout. O recorte proposto usa o TSX já existente e geometria estática em CSS e SVG. [ADR-0002](../adr/0002-stack-frontend-ssg.md) |
| Cor e fontes | `--hero-dark` #2A1114, `--hero-wine` #790E20, `--hero-gold` #D0AE5F, `--hero-cream` #F2EFEC, `--brand-white` #FFFFFF e `--foreground` #252122. Barlow Condensed local disponibiliza 600 e 700. O H1 usa 700. A descrição usa a pilha de sistema em 400, a identificação usa 600 e o CTA usa 700. |
| Layout | A Hero atual empilha foto e painel até 1279 px, com limite de altura da foto entre 768 e 1023 px. A partir de 1280 px, posiciona foto e painel de forma absoluta e fixa o painel em 546 px de altura. `--page-gutter` e a faixa usam largura editorial de até 77,5 rem e margem mínima de 1,5 rem. O cabeçalho fixo usa 72 px no mobile e 88 px a partir de 768 px. |
| Fotografia | O catálogo `src/data/photo-frames.ts` serve a foto autorizada de 1170 × 780 com variantes de 640 e 800 px. O slot atual declara 100vw até 1279 px e 50vw no desktop. A imagem usa `object-fit: cover`, alinhada no topo, com posição horizontal de 50% no empilhado e 63% no desktop. Dimensões, alt e `fetchPriority="high"` vêm no HTML. |
| Dependências e regressão | O CTA usa `action-primary` e sobrescritas locais da SPEC-043. `design.spec.ts` verifica a cor, foco, destino e contrato de imagem. `photo-framing.spec.ts` projeta os rostos e a taça, mas a projeção atual pressupõe `cover` e não testa máscaras. `home.spec.ts`, `home-editorial.spec.ts` e `prerender.spec.ts` protegem a Home e a saída estática. A configuração consultada não usa snapshots de imagem do Playwright. |
| Processo | Perfil default, A2. Gates e artefatos em `AGENTS.md`, `standards/quality-gates.md`, `workflows/feature.md` e `templates/`. Os hooks de CI e Quality no GitHub validam push em `develop`. A auditoria local não identificou `SKILL.md` no recorte examinado nem hook Git ativo no checkout. |

[Componente](../src/features/home/HeroSection.tsx) · [CSS](../src/features/home/hero.css) · [Tokens](../src/styles/globals.css) · [Baseline com 9 resoluções](../docs/audits/hero-tactical-geometry/README.md)

## Escopo inicial e sucesso

- Alterar apenas o palco da Hero na Home. Preservar a faixa, cabeçalho, próxima seção, textos, rota de matrícula, tokens e fotografia.
- Reproduzir o arranjo da referência principal de 1860 × 846 no desktop amplo. Usar o painel bordô baixo à esquerda, a fotografia mais elevada à direita e um contorno dourado que faz a ponte diagonal e o retorno inferior.
- Adaptar a composição entre 320 e 2560 px. Priorizar conteúdo, CTA e foco no mobile. Inspecionar a visibilidade dos rostos e dos troféus após cada recorte.
- Conferir o antes e depois com os mesmos perfis, incluindo 200% de zoom, reflow, axe, leitor de tela, Playwright, Lighthouse, métricas diretas e volume de recursos. A mediana móvel direta do baseline foi 1,700 s de LCP. Nenhuma das nove larguras apresentou overflow horizontal.
- Preservar as rotas, as regras editoriais e o fluxo de release. O redesign tem escopo próprio em relação à release da SPEC-043.

## Hipótese e restrições

> **Hipótese.** A ponte dourada torna a transição entre conteúdo e foto perceptível, e a ordem conteúdo → CTA → foto no mobile reduz a distância até Matrículas. As capturas e o teclado confirmam o arranjo e a descoberta física da ação. Conversão exige observação de uso.

O PNG fornecido orienta a geometria, a hierarquia e o enquadramento. A referência representa a mesma cena, com diferenças visíveis de aparência e recorte. A fotografia autorizada permanece integralmente original, de modo que a comparação visual separa a posição dos elementos da aparência dos pixels da foto. A fidelidade do desktop e a adaptação nos demais tamanhos passam por avaliação humana.

## Aprovação G1

| Campo | Valor |
| --- | --- |
| Aprovador | Elessandro / EPMDEVTECH |
| Estado | Aprovado em 2026-12-13 |
| Decisão | Aprovados o recorte na Hero da Home, a referência indicada e o uso da stack atual |

## Handoff — 2026-12-13 — DISC-040

```yaml
task: null
spec: SPEC-044
from: Discovery
to: Elessandro / EPMDEVTECH
state: parcial
```

- **Feito.** Referência e fotografia verificadas. A Hero de `cc59c03` foi capturada nas nove resoluções e medida em desktop e mobile.
- **Pendente.** Aprovação da [SPEC-044](SPEC-044-hero-geometria-tatica.md) no G3. O [DESIGN-040](DESIGN-040-hero-geometria-tatica.md) já tem G2 aprovado.
- **Decisão.** Preservar a implementação React/Vite conforme ADR-0002 e restringir o redesign à Hero. O recorte móvel é uma proposta registrada no design.
- **Risco.** O desenho angular pode alcançar um atleta ou a taça. Usar as áreas críticas do original como limites de segurança.
- **Próximo passo.** Revisar a SPEC-044 e abrir a tarefa após o aceite G3.
- **Arquivos tocados.** Discovery, design e SPEC preliminares, baseline da auditoria, `PROJECT.md` e `knowledge/stack.md`.

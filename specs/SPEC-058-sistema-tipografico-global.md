# SPEC-058 — Sistema tipográfico global

```yaml
id: SPEC-058
status: implemented
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-18
owner: EPMDEVTECH
created: 2026-12-18
updated: 2026-12-18
related: [SPEC-027, SPEC-047, SPEC-057]
adrs: [ADR-0004]
tasks: [TASK-063]
```

## Discovery (G1) e baseline

Missão humana ACEFFUT-GLOBAL-TYPOGRAPHY-REFINEMENT, executada em perfil Lean/A2. A stack real é React 19, Vite, Tailwind 4 e pré-renderização por rota; não há Astro. O projeto já usa Barlow Condensed 600/700 em títulos e não define uma família de leitura.

| Ponto | Fonte / contrato |
| --- | --- |
| Fontes atuais | `public/fonts/barlow-condensed-{600,700}.woff2`; `@font-face` em `src/styles/globals.css` |
| Título global | `--font-display` em `:root`, usado por Header, Hero, seções da Home, Notícias, Sobre e Apoiadores |
| Leitura | Sem fonte declarada; `--font-sans` do Tailwind 4 em uso residual |
| Famílias rígidas | Georgia em `formation.css`; `sans-serif` em `about.css` |
| Pesos inadequados | `font-weight: 750` em `.article-content`; `font-black` (900) em Blog/404 e `font-extrabold` em títulos; Barlow 600 só no título do rodapé |
| Escala | Alturas fluidas espalhadas em CSS por componente e tamanhos Tailwind pontuais |
| Testes | `home.spec.ts` fixa `.site-brand__place` em 12/14 px e Hero em caixa alta; `home-editorial.spec.ts` exige H3 de conquistas em uma linha a 768 px |
| Infra de QA | Playwright; portas locais 5219; `docker compose` para prévia local; Impeccable ausente do PATH |

## Design (G2)

Direção esportiva, editorial e humanista com duas famílias locais:

- **Barlow Condensed** para títulos, indicadores, números e navegação de destaque, apenas pesos 700 e 800. Caixa alta seletiva (Hero, títulos institucionais e navegação); caixa mista nos demais.
- **Source Sans 3 Variable** para leitura, parágrafos, botões, formulários, metadados, legendas e rodapé, eixo 400–700.
- Escala semântica em `@theme`: `--text-hero`, `--text-h1`…`--text-h4`, `--text-indicator`, `--text-menu`, `--text-menu-mobile`, `--text-body`, `--text-button`, `--text-meta`, `--text-caption`, `--text-footer`, `--text-legal`; pesos (`--font-weight-regular` a `--font-weight-extrabold`), line-height (`--leading-display`, `--leading-heading`, `--leading-body`) e tracking (`--tracking-display`, `--tracking-heading`, `--tracking-body`). Base fluida: 16→17 px, títulos 40/52/64 px, Hero 46→80 px.
- Direção por componente: Hero com H1 800 e CTA Source Sans 600 16 px; indicadores 800; navegação desktop 19 px; menu mobile 34 px; rodapé 14/15 px e legal 13 px; artigo com medida de 60–75 ch.
- Fontes locais WOFF2, subset latin, `font-display: swap`, licença OFL da Source Sans 3 versionada. Preloads no `index.html` propagados ao SSG.

## Aceite (G3)

- Duas famílias em todo o site, sem fallback serifado ou `sans-serif` genérico, sem pesos 600/750/900 na Barlow Condensed.
- Tokens globais e tipografia dos componentes derivados de tokens; `--text-base` do Tailwind alinhado ao corpo.
- Header, Hero, seções, artigos, galeria, Apoiadores, Equipe, rodapé e 404 preservam identidade, funcionalidades, acessibilidade e testes vigentes.
- Medida de leitura de 60–75 ch, contraste e foco preservados; sem overflow ou quebra em 390×844 e 1440×900.
- Preloads presentes no HTML gerado; licenças presentes no build; sem dependências novas.
- Evidências: build, typecheck, lint, Playwright direcionado, capturas, REV-059; sem commit, push, merge ou deploy.

## Gates

G1/G2/G3 registrados a partir da instrução humana explícita de execução via SDD em 18/12/2026. G4 concluído na REV-059; G5 aguardando revisão e aceite humano. Impeccable indisponível localmente.

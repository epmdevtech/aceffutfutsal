# REV-059 — Sistema tipográfico global

| Campo | Registro |
| --- | --- |
| Escopo | [SPEC-058](../specs/SPEC-058-sistema-tipografico-global.md) · [TASK-063](../tasks/TASK-063-tipografia-global.md) |
| Candidato | Alterações locais na `develop` sobre `c20155c` |
| QA | Playwright Chromium, build público, tema claro/escuro preservado, sem dependências novas |
| G5 | Aprovado por Elessandro / EPMDEVTECH em 2026-12-18 |

## Evidências visuais

| Estado | Captura |
| --- | --- |
| Desktop 1440 × 900, cabeçalho e Hero | [desktop-header-hero.png](../docs/audits/typography/desktop-header-hero.png) |
| Desktop 1440 × 900, Sobre | [desktop-about.png](../docs/audits/typography/desktop-about.png) |
| Desktop 1440 × 900, Formação | [desktop-formation.png](../docs/audits/typography/desktop-formation.png) |
| Desktop 1440 × 900, matéria | [desktop-article.png](../docs/audits/typography/desktop-article.png) |
| Desktop 1440 × 900, rodapé | [desktop-footer.png](../docs/audits/typography/desktop-footer.png) |
| Mobile 390 × 844, cabeçalho e Hero | [mobile-header-hero.png](../docs/audits/typography/mobile-header-hero.png) |
| Mobile 390 × 844, menu aberto | [mobile-menu.png](../docs/audits/typography/mobile-menu.png) |
| Mobile 390 × 844, Sobre | [mobile-about.png](../docs/audits/typography/mobile-about.png) |
| Mobile 390 × 844, matéria | [mobile-article.png](../docs/audits/typography/mobile-article.png) |
| Mobile 390 × 844, rodapé | [mobile-footer.png](../docs/audits/typography/mobile-footer.png) |

## Checagens

- Duas famílias locais em todo o site: Barlow Condensed 700/800 em títulos, indicadores, números e navegação; Source Sans 3 Variable 400–700 em leitura, controles, metadados e rodapé.
- `@font-face` com WOFF2 locais, `font-display: swap` e licenças OFL no build. Preloads de fonte no HTML inicial e nas rotas SSG.
- Tokens semânticos em `@theme` para famílias, escala fluida, pesos, line-height e tracking; `--text-base` e `--font-sans` alinhados ao corpo.
- Artigo com medida de 68 ch entre 60 e 75 caracteres; títulos de artigo em Barlow Condensed.
- Cabeçalho desktop 19 px, CTA 16 px Source Sans 600, menu mobile 34 px, rodapé 15 px e legal 13 px; identificação geográfica preservada em 12/14 px.
- Limelight do cabeçalho recalcula após `document.fonts.ready`.
- Sem overflow horizontal em 390 × 844 e 1440 × 900; sem fallback Georgia/sans-serif genérico; sem pesos 600/750/900 na Barlow Condensed declarados.
- O arquivo legado `barlow-condensed-600.woff2` permanece em `public/fonts` sem declaração de uso, mantido por não haver autorização para remoção.

## Resultados dos comandos

- `pnpm typecheck`: aprovado.
- `pnpm build`: aprovado (cliente + geração SSG; fontes e licenças presentes em `dist/fonts`).
- `pnpm lint`: aprovado.
- `pnpm format:check`: aprovado.
- `pnpm test`: 10 arquivos e 74 testes aprovados.
- `pnpm test:e2e tests/e2e/typography.spec.ts` nos projetos Mobile Modern (390 px) e Desktop Standard (1366 px): 6 testes aprovados.
- `pnpm test:e2e tests/e2e/home.spec.ts tests/e2e/home-editorial.spec.ts tests/e2e/header-navigation.spec.ts` nos projetos Mobile Modern, Tablet e Desktop Standard: 83 aprovados e 4 saltos previstos.
- `scripts`: nenhuma dependência nova adicionada.

## Parecer técnico

GO COM RESSALVAS para revisão humana G5: build, typecheck, lint, testes unitários, Playwright direcionado e capturas aprovados; o Impeccable está ausente do PATH e a inspeção visual/de estilos computados foi feita diretamente em Chromium.

## Aceite G5

Elessandro / EPMDEVTECH aprovou o G5 em 2026-12-18 e autorizou commit, push e merge na `main`.

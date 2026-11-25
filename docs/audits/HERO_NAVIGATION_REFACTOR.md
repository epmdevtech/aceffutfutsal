# Auditoria visual e funcional — Hero e navegação ACEFF

```yaml
task: TASK-012
spec: SPEC-009
baseline: bf02f89
date: 2026-11-25
status: QA local concluído e G5 aprovado
```

## Escopo

Refatoração do cabeçalho compartilhado, navegação desktop e mobile, menu “Mais”, Hero da página inicial e faixa institucional logo abaixo. A linha de base foi renderizada a partir do commit `bf02f89`; a especificação visual foi a captura enviada pelo responsável em `2026-11-24 20-48-48`.

## Implementação

- Cabeçalho branco com escudo oficial, assinatura ACEFF FUTSAL / Toledo · Paraná, destinos existentes, menu complementar e CTA para `#matricula`.
- Hero assimétrico com fotografia em tela cheia e painel bordô sólido sobreposto, encostado à base. Na referência de 1440 × 860, o painel mede 620 × 546 px e começa em x=100, y=182; a faixa inferior mede 132 px.
- Título “DO PRIMEIRO / DRIBLE À ALTA / COMPETIÇÃO.”, CTAs para matrícula e seção institucional, mais os três fatos conforme o briefing.
- Em larguras menores que 1280 px, fotografia e painel passam a se suceder sem vão, para manter as pessoas visíveis; os fatos também se reorganizam sem rolagem horizontal.
- Barlow Condensed foi incluída localmente sob SIL Open Font License e aplicada somente à identidade do cabeçalho, ao Hero e aos destaques numéricos. As fontes editoriais das outras seções permanecem.
- O dourado editorial foi ajustado para `#D0AE5F` para atingir contraste AA sobre o bordô do Hero.

## Fotografia e enquadramento

Foi mantido `public/images/hero/hero-champion.webp` (`/images/hero/hero-champion.webp`), fotografia real do elenco ACEFF já utilizada no Hero anterior, por mostrar grupo, comissão e troféu e permitir foco à direita no layout largo. O arquivo original não foi alterado. `object-position` e altura mudam nos breakpoints para preservar rostos, cabeças e troféu. A evidência automatizada de enquadramento verifica a região útil por viewport.

O uso anterior da fotografia não comprova, por si só, autorização para esta nova exposição de destaque. A autorização específica e direitos de imagem devem ser confirmados antes da publicação desta versão.

## Evidências visuais

Capturas antes (baseline) e depois estão em `/tmp/aceff-task012/before/` e `/tmp/aceff-task012/after/`. A matriz gerada inclui 320×568, 375×667, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1366×768, 1440×860, 1440×900, 1920×1080 e 2560×1440. Foram produzidas também capturas do menu aberto e de seções preservadas.

| Evidência | Arquivo |
| --- | --- |
| Referência principal, 1440 × 860 | [`1440x860-hero.png`](</tmp/aceff-task012/after/1440x860-hero.png>) |
| Mobile, 390 × 844 | [`390x844-hero.png`](</tmp/aceff-task012/after/390x844-hero.png>) |
| Tablet, 1024 × 768 | [`1024x768-hero.png`](</tmp/aceff-task012/after/1024x768-hero.png>) |
| Ultrawide, 2560 × 1440 | [`2560x1440-hero.png`](</tmp/aceff-task012/after/2560x1440-hero.png>) |
| Menu Mais aberto | [`1440-menu-aberto.png`](</tmp/aceff-task012/after/1440-menu-aberto.png>) |

As imagens foram inspecionadas. Em 1440 × 860 a composição renderizada corresponde às medidas editoriais especificadas; no tablet e mobile a fotografia fica antes do painel para evitar cortes de pessoas. A validação por captura não equivale à aprovação G5.

## QA executado

- [x] Baseline e capturas posteriores produzidos nos 12 viewports.
- [x] Inspeção visual de desktop, tablet, mobile e ultrawide.
- [x] Playwright de captura: sem overflow horizontal, erros de console ou imagens/requisições quebradas nos 12 viewports; menu Mais fecha por Escape.
- [x] axe na captura mobile: zero violações reportadas.
- [x] `pnpm format:check`.
- [x] `pnpm lint`.
- [x] `pnpm typecheck`.
- [x] `pnpm test`: 51 testes em 7 arquivos.
- [x] `CI=true pnpm test:e2e`: 112 passaram e 38 foram ignorados conforme escopos/condições dos testes.
- [x] `pnpm audit:design`: aprovado.
- [x] `pnpm build`: conteúdo validado, Vite produzido e páginas/Sitemap prerenderizados.
- [x] Aprovação humana de G5 registrada na [REV-011](../../reviews/REV-011-hero-navegacao.md).

## Pendências institucionais e de aprovação

- Confirmar a faixa etária 5–17 anos, as seis categorias e os três destaques da faixa com a ACEFF antes da publicação.
- Confirmar autorização específica e direitos de imagem da fotografia no Hero.

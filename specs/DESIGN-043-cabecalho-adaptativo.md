# DESIGN-043 — Cabeçalho adaptativo com acabamento dourado

```yaml
id: DESIGN-043
title: Cabeçalho adaptativo com acabamento dourado
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-16
discovery: DISC-042
created: 2026-12-16
updated: 2026-12-16
level: AA
```

## 1. Fluxo principal

```
Topo (default) → rolagem > 80 px → compacto → rolagem < 24 px → topo (default)
```

## 2. Fluxos alternativos e de erro

- Sem `IntersectionObserver`: permanece em `default`; navegação e CTA intactos.
- Sem `backdrop-filter`: fundo branco sólido no compacto.
- Movimento reduzido: troca imediata de estado, sem transição.
- Menu mobile aberto: estado suspenso até o fechamento.
- Falha de registro do observador: permanece em `default`.

## 3. Inventário de telas

| Tela | Propósito | Componentes | Tokens |
| --- | --- | --- | --- |
| Cabeçalho global | Navegação e conversão | `Header`, marca, `site-nav`, CTA, menu mobile | `--header-*`, `--hero-gold` |

## 4. Estados obrigatórios

| Tela | Vazio | Carregando | Erro | Sem permissão | Sucesso |
| --- | --- | --- | --- | --- | --- |
| Header | n/a | n/a | estado `default` | n/a | `default` / `compact` |

## 5. Componentes

| Componente | Existente? | Ficha | Observações |
| --- | --- | --- | --- |
| `Header` | sim | `src/components/layout/Header.tsx` | Recebe `data-state`, sentinelas e controlador |
| Marca/escudo | sim | `.site-brand`, `.site-brand__crest` | Escudo reduz por token |
| Navegação | sim | `.site-nav`, `.site-mobile` | Sem mudança de destinos |
| CTA | sim | `.site-header__cta` | Texto e destino preservados |

## 6. Conteúdo

| Local | Texto | Observação i18n |
| --- | --- | --- |
| Links | Início, Sobre, Formação, Equipe, Conquistas, Notícias, Galeria, Apoiadores | Inalterado |
| CTA | Matrículas | Inalterado |

## 7. Responsividade

| Breakpoint | Comportamento |
| --- | --- |
| ≤ 359 px | Cabeçalho 72 px → 60 px; escudo 32 px → 26 px |
| 360–767 px | Cabeçalho 72 px → 60 px; escudo 40 px → 34 px; CTA visível |
| 640–767 px | Escudo 44 px → 37 px |
| 768–1279 px | Cabeçalho 88 px → 64 px; escudo 52 px → 42 px; menu mobile |
| ≥ 1280 px | Navegação horizontal; mesmo estado compacto |

## 8. Acessibilidade

| Requisito | Como atende |
| --- | --- |
| Teclado | Ordem e destinos existentes preservados; Escape fecha o menu |
| Foco | `:focus-visible` global; linha dourada também no foco |
| Contraste | Texto vinho/bordô sobre branco ≥ 4,5:1; fundo compacto ≥ 90% branco |
| Semântica | `<header>`, `<nav aria-label>`, `aria-current`, `aria-expanded` |
| Leitor de tela | Nomes e estados atuais preservados; sentinelas `aria-hidden` |
| Movimento reduzido | Transições removidas; estado muda de imediato |
| Reflow | 320 px sem overflow; escudo e CTA com áreas ≥ 44 px |

## 9. Critérios de aceite visual

- [ ] CA-V01: no topo, fundo branco sólido e altura original.
- [ ] CA-V02: compacto com fundo branco translúcido, blur e sombra discreta.
- [ ] CA-V03: linha dourada de 1 px no rodapé do compacto, opacidade 35–60%.
- [ ] CA-V04: escudo reduz proporcionalmente, sem distorção.
- [ ] CA-V05: link ativo e hover com texto bordô e linha dourada.
- [ ] CA-V06: CTA bordô permanece visível e com contraste.

## 10. Aprovação (G2)

| Campo | Valor |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-12-16 |
| Observações | Aprovação registrada a partir da instrução humana explícita para executar a missão pelo SDD do projeto. |

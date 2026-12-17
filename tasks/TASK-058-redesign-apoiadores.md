# TASK-058 — Implementar o redesign de Atuação e Patrocínio

```yaml
id: TASK-058
spec: SPEC-053
status: done
owner: EPMDEVTECH
profile: default
created: 2026-12-17
```

Aplicar o [DESIGN-049](../specs/DESIGN-049-redesign-apoiadores.md) somente ao recorte aprovado de `/apoiadores`.

1. Evoluir `SponsorImpact` e `SponsorContact`, preservando a vitrine em `SponsorsSection`.
2. Reutilizar o fluxo de cópia com feedback temporário no patrocínio, mantendo o comportamento de Matrículas.
3. Verificar CA-01 a CA-05 da [SPEC-053](../specs/SPEC-053-redesign-apoiadores.md) em builds locais, Playwright, Impeccable e evidência renderizada. Encaminhar ao G5.

## Handoff — 2026-12-17 — TASK-058

- **Estado.** Concluída com aceite G5 de Elessandro / EPMDEVTECH em 17/12/2026.
- **Feito.** Composição editorial com foto autorizada, datas e fontes preservadas, CTA bordô, painel com feedback e link oficial. Playwright verificou Apoiadores nos builds público e de prévia e a regressão de cópia fora da rota. [REV-054](../reviews/REV-054-redesign-apoiadores.md)
- **Decisões.** A seção superior segue o briefing escrito. O CTA segue a imagem fornecida. O divisor usa o controlador Scroll Reveal existente e a cópia de Matrículas mantém a confirmação original. [DESIGN-049](../specs/DESIGN-049-redesign-apoiadores.md)
- **Limite.** Os avisos de Impeccable restantes se referem ao cabeçalho, ao rodapé e ao texto da vitrine, fora do recorte.
- **Continuidade.** Após o aceite, Elessandro / EPMDEVTECH autorizou commit, push e acompanhamento dos workflows. A `develop` recebeu `e567b4c`. O CI passou e o Quality encontrou falhas em testes integrados de Sobre e do Hero. A análise de Sobre está na [REV-053](../reviews/REV-053-redesign-sobre.md#regressão-integrada-em-develop). [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50117253569) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50117253976)
- **Arquivos tocados.** Componentes e estilos de Apoiadores, texto do contato, integração do divisor, hook de cópia e testes do recorte.

### Handoff da integração

- **Estado.** Concluída. O commit `1cb5dff` está em `develop` com CI e as duas matrizes do Quality aprovados. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50167898837) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50167898921)
- **Feito.** Ajustados os testes do título de Sobre, do posicionamento da foto no accordion e do hover do Hero. A regressão local registrou 45 aprovações, sem retries.
- **Continuidade da release.** O aceite humano G5 da grade de Notícias em `1cb5dff` foi registrado na [REV-050](../reviews/REV-050-grade-editorial-noticias.md#aceite-g5).

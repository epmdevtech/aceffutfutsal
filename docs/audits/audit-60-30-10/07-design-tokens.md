# Tokens por papel

A base já tem :root, @theme inline e .theme-dark. Há estados globais de ação, aliases Tailwind e exceções locais por seção. A maturidade é intermediária: a integração existe, mas valores idênticos têm nomes locais distintos e --accent significa bordô hoje. Remapear --accent globalmente para dourado mudaria links, filtros, botões secundários e seus estados em fundos claros.

| Primitivas candidatas | Valores existentes ou propostos |
|---|---|
| Branco e papel | #FFFFFF, #F7F5F5; reter #F2EFEC na faixa do Hero |
| Vermelho | #420609 profundo, #59090E hover, #700C12 ação, #790E20 painel, #981B24 ênfase |
| Dourado | #D0AE5F ênfase em vinho. #C6A04A local até comparar no método. |
| Neutros | #17100F e #252122 texto, #514744 secundário editorial, #71686A auxiliar, #E4DCDD divisor |
| Feedback | #166534 sucesso, #A11626 erro, #1E4678 informação. Alerta pode usar #17100F em papel claro, ícone e rótulo “Atenção”. |

| Semântica | Vínculo proposto | Aplicação |
|---|---|---|
| brand-primary / brand-highlight | --brand-primary / dourado aprovado | identidade e distinção editorial |
| background / surface / surface-inverse | branco / papel / vinho profundo | leitura, grupo e inversão |
| text-primary / secondary / inverse | --foreground / --muted-foreground / branco | corpo, legenda e painel |
| border / border-control | --border / --input | separação ornamental e contorno funcional |
| action-primary / secondary | bordô preenchido / texto bordô com contorno | Matrículas, copiar mensagem |
| action-on-brand | dourado com grafite ou creme com vinho, conforme G2 | um CTA em painel escuro |
| focus / focus-inverse | bordô / branco ou --brand-subtle | anel visível sobre o fundo adjacente |
| success / warning / error / info | --success / texto grafite com rótulo / --danger / --info | feedback com mensagem explícita |

Somente criar token de componente quando há uma decisão independente de um papel global. Header usa background, card usa border e Footer usa surface-inverse diretamente. Hero pode reter --hero-wine; botão padrão usa ação e hover globais. Navigation active reutiliza a primária junto com sublinhado. Achievement highlight é alias de brand-highlight caso a distinção seja aprovada. Migrar primeiro duplicatas exatas e testar consumidores de .theme-dark antes de unificar tons parecidos.

Exemplo conceitual compatível com o @theme inline do Tailwind 4 instalado:

```css
:root {
  --gold-400: #d0ae5f;
  --brand-highlight: var(--gold-400);
  --action-on-brand-bg: var(--brand-highlight);
  --action-on-brand-text: var(--site-ink);
}
@theme inline {
  --color-highlight: var(--brand-highlight);
  --color-action-on-brand: var(--action-on-brand-bg);
  --color-on-action: var(--action-on-brand-text);
}
```

No protótipo de G2, um CTA poderia combinar bg-action-on-brand e text-on-action. A decisão de hover inclui contraste do texto e contraste de foco contra o painel. Os aliases novos coexistem com text-accent e --accent atuais durante a migração. Excluir duplicatas só após rastrear referências em CSS, JSX, metadados e verificações de scripts/audit-design.ts.

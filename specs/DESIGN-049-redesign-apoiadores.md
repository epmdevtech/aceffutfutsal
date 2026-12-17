# DESIGN-049 — Atuação e Patrocínio em Apoiadores

```yaml
id: DESIGN-049
status: approved
owner: EPMDEVTECH
created: 2026-12-17
approved_at: 2026-12-17
discovery: DISC-048
accessibility: WCAG 2.2 AA
```

## Composição

O briefing escrito define a parte superior. A parte inferior da [imagem fornecida](</home/elessandro/Imagens/aceffutsal/Apoiadores/2ae3861a-723e-4f09-b274-422481c9ae6b.png>) orienta a seção de patrocínio.

| Seção | Desktop a partir de 1024 px | Tablet e celular |
| --- | --- | --- |
| Atuação esportiva e social | Off-white, container institucional, foto à esquerda e conteúdo à direita em 45%/55%, com gap de 40–56 px. Recortar a foto autorizada da volta olímpica em 5:4 com `PhotoFrame`, raio de 8 px e foco no grupo e no troféu. H2 bordô e dois registros empilhados com divisor de 1 px. Datas na mesma linha dos títulos quando couberem. | Foto acima dos registros, ocupando a largura do conteúdo. Manter datas junto aos respectivos títulos e as fontes abaixo das descrições. |
| Apoie a formação no futsal | Faixa bordô sólida de largura integral, linha dourada fina no topo e círculo parcial de quadra à esquerda com cerca de 18% de opacidade. Grid 45%/55% centralizado, respiro vertical de 64–80 px e painel off-white de raio discreto, com a proporção visual da referência. Deixar um intervalo claro antes do rodapé. | Texto institucional acima do painel. Reduzir a geometria, empilhar os botões e preservar a leitura a 320 px. |
| Mensagem para empresas | H3 bordô, instrução breve e mensagem selecionável com filete dourado à esquerda. Botões alinhados horizontalmente, com 12–16 px de intervalo, se os rótulos couberem. “Copiar mensagem” com borda bordô e “Abrir Instagram” preenchido em bordô. | Mesma hierarquia, com botões de largura disponível e espaço reservado para o feedback. |

Usar os tokens institucionais de bordô, dourado e superfícies claras, preservando 60–30–10. Títulos em Barlow Condensed. H2 de Atuação entre 40–48 px, títulos dos resultados entre 30–36 px, H2 de Patrocínio entre 44–56 px e H3 do painel entre 26–32 px. Corpo entre 16–18 px, auxiliares entre 14–16 px e botões entre 48–52 px. Reutilizar os ícones de copiar, confirmação e Instagram da biblioteca atual.

## Conteúdo e interação

- **Resultados.** Exibir “Título Sub-12”, com “Temporada 2025” e fonte “Prefeitura de Toledo”, e “Mais de 150 inscritos”, com “Junho de 2024” e fonte “Prati-Donaduzzi via Sindusfarma”. Preservar por inteiro as descrições e os destinos definidos na [SPEC-039](SPEC-039-jornada-patrocinio.md). Sublinhado e seta decorativa identificam os links externos. A foto representa a atuação esportiva e fica sem texto sobreposto.
- **Patrocínio.** “Apresente sua empresa e sua ideia de apoio. Copie a mensagem, abra o perfil da Aceffut e toque em Mensagem.” No painel, usar “Substitua [empresa] pelo nome da sua empresa antes de enviar.” e o texto atual de `sponsorInquiry.message`, compartilhado com a ação de copiar.
- **Cópia.** Os estados “Copiar mensagem”, “Mensagem copiada” e “Não foi possível copiar” ocupam o mesmo espaço. A confirmação visual e o ícone de sucesso aparecem após a cópia, são anunciados em uma única região `aria-live="polite"` e voltam ao estado inicial em cerca de 2,5 s. Em caso de falha, selecionar o parágrafo e orientar a cópia manual. Manter o foco no controle e permitir nova tentativa.
- **Instagram.** “Abrir Instagram” abre o perfil oficial em nova aba, com `noopener noreferrer` e indicação acessível. Com JavaScript desabilitado, a mensagem permanece selecionável, a orientação de cópia manual e o link ficam disponíveis.
- **Movimento.** Reutilizar a entrada de imagem, o stagger dos dois registros, o Line Reveal e as entradas de texto e painel. Duração de 350–550 ms e atraso acumulado de até 160 ms. Animações de execução única. Foco e movimento reduzido tornam o conteúdo disponível imediatamente.

## Verificação do G2

Preservar Hero, marcas, rodapé, metadados e conteúdo das demais rotas. Verificar as duas fontes e o perfil institucional, contraste, foco, ordem por teclado, cópia nos dois estados, reflow e o enquadramento em 390×844, 768×1024 e 1440×900. Usar o Impeccable somente em `/apoiadores` quando disponível.

**Aceite G2.** Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite do DESIGN-049. A [SPEC-053](SPEC-053-redesign-apoiadores.md) segue para G3.

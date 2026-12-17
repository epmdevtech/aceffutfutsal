# DISC-048 — Redesign de Atuação e Patrocínio em Apoiadores

```yaml
id: DISC-048
status: approved
owner: EPMDEVTECH
created: 2026-12-17
approved_at: 2026-12-17
task_request: ACEFFUT-SUPPORTERS-REDESIGN
```

## Problema e público

Quem chega a `/apoiadores` para conhecer o trabalho da Aceffut ou propor uma parceria encontra os dois resultados datados em colunas e a mensagem de contato em um painel claro contido na vitrine. A proposta aproxima os dados da atuação em quadra e dá destaque à jornada de contato, preservando o caráter histórico dos resultados e o Instagram institucional.

## Escopo proposto

- **Atuação esportiva e social.** Foto do acervo à esquerda no desktop e dois resultados empilhados à direita, com divisores finos, datas e fontes originais. A foto editorial proposta é `/images/championships/volta-olimpica.webp`, autorizada no catálogo, com a equipe e o troféu em quadra. A foto ilustra a atuação esportiva e não identifica o resultado Sub-12 de 2025.
- **Patrocínio.** Usar a parte inferior da referência 01 como alvo visual. A faixa bordô contém o texto institucional à esquerda e o painel claro à direita, com geometria de quadra, linha dourada e os dois controles lado a lado no desktop. Empilhar em telas estreitas e preservar a separação em relação ao rodapé.
- **Conversão.** Reutilizar o texto de `sponsorInquiry.message` para exibição e cópia. O botão comunica sucesso somente após a Clipboard API resolver, informa falha com seleção manual e volta ao estado inicial após cerca de 2,5 s no sucesso. O Instagram abre o perfil oficial independentemente da cópia. O texto e o link permanecem acessíveis sem JavaScript.
- **Limites.** A interface muda somente nessas seções de `/apoiadores`. Preservar Hero, vitrine, marcas, cabeçalho, rodapé, metadados, demais rotas, comportamento do formulário de Matrículas e dados e destinos históricos. Entrega local, sem commit, push, merge ou deploy.

## Referências e dependências

- A imagem anexada e a cópia em `/home/elessandro/Imagens/aceffutsal/Apoiadores/2ae3861a-723e-4f09-b274-422481c9ae6b.png` têm o mesmo conteúdo. Sua parte inferior mostra o CTA bordô e o painel. Com a ausência confirmada da referência 02, o responsável aprovou o briefing escrito como referência da composição superior, com foto à esquerda e resultados empilhados.
- Reutilizar React, Vite, HTML pré-renderizado, TypeScript, Tailwind e CSS nativo, conforme a [ADR-0002](../adr/0002-stack-frontend-ssg.md), aproveitando `PhotoFrame`, Lucide e Scroll Reveal.
- Os resumos e destinos já têm aceite editorial na [SPEC-039](SPEC-039-jornada-patrocinio.md). Os períodos e a atribuição do registro de 2024 à Prati-Donaduzzi permanecem explícitos.

## Verificação e continuidade

O escopo usa o perfil `default`, autonomia A2 e documentação concisa. Após G1, G2 e G3, verificar build, typecheck, Playwright focado, modos público e de prévia, Clipboard API com sucesso e falha simulados, teclado, movimento reduzido, overflow a 320 px, contraste, marcas, fontes e Instagram. Capturar 390×844, 768×1024 e 1440×900. Rodar Impeccable apenas em `/apoiadores` na porta registrada 5219, se disponível. Nenhum envio de mensagem durante QA.

**Aceite G1.** Elessandro / EPMDEVTECH confirmou em 17/12/2026 que só há uma imagem para Apoiadores e aprovou a proposta de usar o briefing escrito na seção superior. O [DESIGN-049](DESIGN-049-redesign-apoiadores.md) segue para G2.

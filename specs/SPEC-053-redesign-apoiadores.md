# SPEC-053 — Atuação e Patrocínio em Apoiadores

```yaml
id: SPEC-053
title: Atuação e Patrocínio em Apoiadores
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-17
updated: 2026-12-17
approved_at: 2026-12-17
discovery: DISC-048
design: DESIGN-049
adrs: [ADR-0002, ADR-0004]
```

## Contexto e escopo

Redesenhar as seções de atuação e patrocínio de `/apoiadores` para apresentar os dois resumos históricos junto a uma foto editorial e facilitar o contato de empresas. O briefing escrito define a apresentação superior e a parte inferior da imagem fornecida define o alvo visual do CTA. Preservar Hero, cabeçalho, rodapé, vitrine de marcas, logotipos, metadados, demais rotas e o formulário de Matrículas. Entrega local, sem commit, push, merge ou deploy. [Discovery](DISC-048-redesign-apoiadores.md) · [Design](DESIGN-049-redesign-apoiadores.md)

A SPEC complementa a [SPEC-039](SPEC-039-jornada-patrocinio.md) no recorte aprovado, preservando suas regras de conteúdo, fontes, elegibilidade e canal oficial.

## Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | Compor a seção clara “Atuação esportiva e social” com a foto autorizada da volta olímpica à esquerda e os dois registros empilhados à direita a partir de 1024 px. Usar proporção aproximada de 5:4, raio de 8 px, gap de 40–56 px e o container do projeto. Empilhar a foto acima dos registros no tablet e no celular. |
| RF-02 | Exibir “Título Sub-12” e “Mais de 150 inscritos” com o ano ou mês e ano originais, as descrições vigentes e os links sublinhados “Prefeitura de Toledo” e “Prati-Donaduzzi via Sindusfarma”. Manter os destinos e atribuir explicitamente o registro histórico de 2024 à Prati-Donaduzzi. |
| RF-03 | Manter a âncora `#patrocinio`. Entregar a faixa bordô de largura integral, linha dourada fina, círculo parcial de quadra, texto institucional e painel claro “Mensagem para empresas”. Usar grid 45%/55% no desktop e empilhar o conteúdo em telas estreitas. Deixar uma separação clara antes do rodapé. |
| RF-04 | Exibir e copiar exatamente `sponsorInquiry.message`. Reutilizar a Clipboard API e seleção manual do projeto. Confirmar sucesso somente após a cópia, trocar ícone e rótulo, anunciar o estado e retornar ao inicial após cerca de 2,5 s. Em caso de falha ou API ausente, mostrar o erro, selecionar o texto e orientar a cópia manual. Preservar largura, foco e possibilidade de nova tentativa. |
| RF-05 | Manter “Abrir Instagram” disponível independentemente da cópia, com destino `https://www.instagram.com/aceffutfutsal/`, nova aba protegida e indicação acessível. Com JavaScript desabilitado, manter a mensagem selecionável, orientar a cópia manual e manter o link funcional. |

## Requisitos não funcionais

| ID | Requisito |
| --- | --- |
| RNF-01 | Usar React/Vite, TypeScript, Tailwind e CSS nativo na stack vigente. Reutilizar `PhotoFrame`, variantes responsivas, dimensões intrínsecas, tokens e ícones existentes. Preservar o recorte responsivo da foto sem alterar o original. |
| RNF-02 | Reutilizar o controlador Scroll Reveal com execução única, efeitos de 350–550 ms e atraso acumulado máximo de 160 ms. Preservar a exibição imediata de conteúdo e controles para foco, movimento reduzido, fragmentos e ausência de JavaScript. |
| RNF-03 | Atender WCAG 2.2 AA no recorte. Preservar hierarquia, semântica, foco, operação por teclado, estado anunciado em região `aria-live`, contraste e reflow a 320 px. A geometria de quadra é decorativa e não interativa. |
| RNF-04 | Preservar as regras de publicação das marcas e as respostas dos builds público e de prévia. Manter os manifestos de dependências e os estilos globais. Nenhum envio real durante o QA. |

## Critérios de aceite

| ID | Evidência exigida |
| --- | --- |
| CA-01 | Capturas de 390×844, 768×1024 e 1440×900 confirmam a composição, a foto local com recorte de 8 px, a ordem dos registros e a correspondência do CTA com a referência. |
| CA-02 | Playwright verifica ordem, períodos, descrições e URLs originais, além da preservação do Hero, da vitrine e dos nomes e destinos das marcas elegíveis nos builds público e de prévia. |
| CA-03 | Playwright confirma cópia exata, espera pela resolução da Clipboard API, estados de sucesso e falha, anúncio, estabilização de largura, retorno ao estado inicial e seleção em caso de erro. Conferir foco, teclado e nova tentativa. Validar Instagram isoladamente com navegação interceptada. |
| CA-04 | Verificar foco, contraste, reflow a 320 px, ausência de overflow nas três larguras das capturas, movimento reduzido, acesso direto a `#patrocinio` e disponibilidade do texto e do link sem JavaScript. |
| CA-05 | Build, typecheck e Playwright direcionados executados. Impeccable exclusivamente em `/apoiadores`, se disponível, com achados e decisões registrados no review G5. |

## Riscos e dependências

- O recorte 5:4 pode cortar atletas nas bordas. Conferir os rostos relevantes, o troféu e o contexto de quadra em desktop e mobile.
- A mensagem de erro é mais longa que o rótulo inicial. Reservar espaço e empilhar controles quando necessário, mantendo a largura ao alternar os estados.
- A elegibilidade e a apresentação das marcas dependem dos catálogos atuais. Verificar ambos os builds para evitar alteração na vitrine.

## Submissão ao G3

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite da SPEC-053. [TASK-058](../tasks/TASK-058-redesign-apoiadores.md)

## Verificação do candidato

O candidato local passou pelo G4 e recebeu o aceite humano do G5 em 17/12/2026. [REV-054](../reviews/REV-054-redesign-apoiadores.md#aceite-g5)

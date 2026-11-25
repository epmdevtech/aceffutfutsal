# Jornada de formação esportiva da ACEFF

Linha de base `bf02f89`, branch `develop`, em 2026-11-24. A seção mostrava seis blocos simultâneos, com hierarquia repetida, seis CTAs equivalentes e ausência de fotografia. O desenho implementado segue a captura `18-53-09`, identificada pelo responsável como referência aprovada. Foram guardadas as nove capturas anteriores antes das alterações. [TASK-011](../../tasks/TASK-011-jornada-formacao.md) · [SPEC-008](../../specs/SPEC-008-jornada-formacao.md) · [Referência fornecida](</tmp/aceff-task011/before/referencia-aprovada.png>) · [Linha de base a 1366 px](</tmp/aceff-task011/before/formacao-1366.png>)

## Composição e interação

O cabeçalho central, as três fases agrupadas, a linha contínua e a seleção inicial SUB-11 reproduzem a hierarquia da referência. A fotografia e o conteúdo dividem o painel em duas metades no desktop. Em telas estreitas, a fotografia fica acima do conteúdo no mesmo painel. As idades das fases, a serifa local em Georgia e as competências seguem as instruções escritas. Esses elementos e o foco demonstrativo explicam a diferença de altura em relação à captura esquemática.

A seleção atualiza o indicador, a fase, o conteúdo, a fotografia, o número e o CTA. Setas, Home e End movem o foco. Enter e Espaço selecionam. O painel e o anúncio acessível seguem a categoria selecionada. Movimento reduzido desativa as transições do componente. O CTA mantém a âncora existente `#matricula`. O formulário recebe a opção da categoria selecionada. No fallback, o perfil oficial do Instagram e a categoria de interesse ficam visíveis na página de contato.

## Fotografia e dados institucionais

As seis fotos são registros reais já inventariados pela ACEFF. Os arquivos originais foram preservados. O painel carrega a miniatura WebP responsiva da foto ativa, com ponto focal, camada vinho discreta e número contornado. As categorias do painel representam as etapas formativas. A idade das pessoas nas imagens fica sem atribuição. A primeira versão usava uma foto com identificação “SUB-12” no arquivo para o painel SUB-11. A revisão trocou essa foto por um treino coletivo sem identificação etária.

| Painel | Registro no inventário | Enquadramento |
| --- | --- | --- |
| SUB-07 | Condução de bola | Centralizar ação e bola com margem no topo. |
| SUB-09 | Atleta diante do painel de competição | Enquadrar a pessoa e a taça na região central. |
| SUB-11 | Treino coletivo com orientação técnica | Priorizar a fileira de rostos e o treinador à direita. |
| SUB-13 | Grupo reunido junto à quadra | Manter a faixa central do retrato e os rostos alinhados. |
| SUB-15 | Comemoração em quadra | Priorizar os dois rostos e os gestos de comemoração. |
| SUB-17 | Atleta com troféu e medalha | Manter o rosto, a medalha e o troféu na área central. |

Elessandro / EPMDEVTECH autorizou em 2026-11-24 o uso das seis fotografias no build público da seção Formação. O catálogo da Formação fornece ao Vite e à geração estática apenas as variantes responsivas desses registros. A galeria mantém sua própria elegibilidade. As idades, descrições e competências seguem o catálogo existente com indicação de referência. A prévia mostra Lúdico, Técnico e Competitivo com trilhos vazios e identificação demonstrativa. Ênfases, metodologias e organização das turmas aguardam confirmação institucional. [REV-010](../../reviews/REV-010-jornada-formacao.md)

## Arquivos alterados

- `src/data/categories.ts` mantém categorias, fases e referência fotográfica, e gera o rótulo usado no contato.
- `src/features/home/FormationSection.tsx` e `formation.css` implementam a seção e seus estilos locais.
- `HomePage.tsx` e `EnrollmentSection.tsx` conectam o CTA ao fluxo existente de contato.
- `scripts/gallery.ts`, `scripts/generate-pages.ts`, `vite.config.ts` e `src/vite-env.d.ts` entregam as variantes autorizadas à Formação no HTML estático e no cliente.
- `tests/e2e/formation.spec.ts` cobre os seis estados, fotos, teclado e encaminhamento ao contato. `tests/e2e/gallery-editorial.spec.ts` verifica a elegibilidade independente da galeria e a presença dos arquivos autorizados.

## Validação

Matriz Playwright em 320×568, 375×667, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 e 1920×1080. A inspeção compara a seção anterior, a referência fornecida e os seis estados. A revisão visual independente motivou ajustes na linha das idades em mobile, no contorno dos números e no espaçamento antes do CTA em tablet.

- [x] Comparativo do SUB-11 e inspeção de 54 capturas da versão final. A altura da seção permaneceu igual nas seis seleções de cada viewport. A menor largura de controle foi 48 px. Nenhuma imagem falhou e a matriz ficou sem overflow ou erros de console. [Comparativo](</tmp/aceff-task011/after/comparativo-sub-11.jpg>) · [Mobile](</tmp/aceff-task011/after/estados-320-390.jpg>) · [Tablet](</tmp/aceff-task011/after/estados-430-1024.jpg>) · [Desktop](</tmp/aceff-task011/after/estados-1366-1920.jpg>)
- [x] Navegação por teclado e foco, seleção, anúncio, CTA e passagem da categoria ao contato. O axe-core passou em 21 regras aplicáveis no SUB-11 em cada viewport, sem violações automáticas. O contraste do número ornamental ficou para inspeção visual. O conteúdo textual usa contraste de pelo menos 4,89:1 no fundo claro e 13,80:1 no painel. O contorno do marcador futuro tem 3,46:1 com o fundo.
- [x] Lint, formatação, tipagem, auditoria de design, validação de conteúdo e build passaram. Vitest executou 51 testes. Playwright passou em 102 casos no cenário Instagram, 102 com WhatsApp sintético e dois na prévia. Os dez casos da Formação passaram novamente no build público após o refinamento visual e na prévia em execução após o ajuste da âncora.
- [x] Preservação de marcação e dimensões verificada em 44 comparações de componentes nas cinco rotas a 390 e 1366 px. Título, descrição, canonical, Open Graph, sitemap e robots permaneceram iguais. [Resultado das comparações](</tmp/aceff-task011/preservation.json>)
- [x] Na prévia em execução, a abertura direta em `#formacao` posicionou o início da seção a cerca de 4 px do cabeçalho em 390 e 1366 px. O cenário SUB-09 carregou a foto e preservou a categoria no contato nas duas larguras.
- [x] Aceite humano G5 e autorização de uso das seis fotos na seção Formação. [REV-010](../../reviews/REV-010-jornada-formacao.md)
- [x] Após a autorização, o Chromium abriu os seis estados do build público em nove viewports. As miniaturas foram decodificadas sem erros ou overflow. A altura variou 0 px entre os estados. O HTML estático trouxe a foto de SUB-11. A galeria pública continuou com o catálogo vazio, com os arquivos originais e exclusivos sujeitos às permissões anteriores. Lint, formato, tipos, auditoria de design, Vitest e os builds público e de prévia passaram novamente. [Mobile público](</tmp/aceff-task011/public-approved/sub-11-390.png>) · [Desktop público](</tmp/aceff-task011/public-approved/sub-11-1366.png>)
- [ ] Confirmação das ênfases pedagógicas e da organização das turmas.

### Desempenho local

Cinco repetições por variante e largura em Chromium compararam os builds públicos a partir do disco. O ensaio de 390×844 usou CPU a um quarto da velocidade. Na rodada final, o LCP mediano passou de 948 a 1116 ms em 390×844 e de 428 a 480 ms em 1366×768. O CLS foi zero nas 20 amostras. Uma rodada anterior mediu 1328 a 1284 ms no mobile e 384 ms em ambas as versões no desktop. Os resultados registram variabilidade no ambiente local e não representam dados de campo. [Amostras finais](</tmp/aceff-task011/performance-final.jsonl>)

## Handoff — 2026-11-24 — TASK-011

```yaml
task: TASK-011
spec: SPEC-008
from: Codex
to: EPMDEVTECH
state: concluída
```

**Feito.** Seção, estados, contato e HTML estático implementados. G5 aprovado. As variantes das seis fotografias foram autorizadas e verificadas no build público local. As evidências ficam em `/tmp/aceff-task011`.

**Pendente.** Validação institucional das ênfases e turmas. A galeria mantém sua própria autorização de uso.

**Próximo passo.** Seguir o fluxo de publicação quando solicitado. [REV-010](../../reviews/REV-010-jornada-formacao.md)

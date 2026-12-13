# DESIGN-039 — Formação e CTA estratégico da Aceffut

```yaml
id: DESIGN-039
title: Formação e CTA estratégico da Aceffut
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-13
discovery: DISC-039
created: 2026-12-13
updated: 2026-12-13
level: AA
```

A proposta usa branco #FFFFFF, bordô de marca #700C12, bordô de painel #790E20 e bordô profundo #420609. O dourado #D0AE5F fica reservado ao subtítulo da abertura vinho e à ação estratégica do Hero. Grafite #252122 e texto auxiliar #514744 sustentam a leitura clara. O tratamento de #C6A04A e #17100F está na matriz de migração. As cores descrevem a paleta digital e os arquivos de marca preservam a referência institucional. [Matriz de uso e tokens](../docs/audits/audit-60-30-10/design-review/decisoes-e-validacao.md)

## Fluxos e superfícies

| Área | Proposta para revisão | Estados e conteúdo preservados |
|---|---|---|
| Home | Header branco com Matrículas em bordô. Painel Hero em #790E20, fotografia real no enquadramento existente, CTA contextual dourado com grafite. Entre 768 e 1023 px, limitar a altura da foto para abrir espaço na primeira dobra. | Preservar “Informações sobre matrículas”, destino /matriculas, indicadores de idade e a ordem editorial. Hover creme, pressionado ouro escuro e foco branco afastado sobre o painel. |
| Formação | Abertura curta em bordô, título branco e subtítulo dourado. Corpo branco com tópicos numerados em bordô, descrição #514744, separadores discretos e foto lateral quando houver largura. | Preservar H1/H2, textos, ordem, lista semântica, foto e link “Ver etapas por idade”. O número da foto é redundante à categoria; a simulação o oculta. |
| Categorias | Manter trilha clara, categoria ativa com marcador maior, preenchimento bordô e centro branco. Painel ativo em bordô profundo e CTA contextual claro. | Manter seis abas, setas do teclado, idade, nome da categoria e consulta por parâmetro. Preservar a alternativa quando faltar foto. |
| Demais destinos | Rodapé bordô profundo, cards e logos sobre superfícies claras, tipografia atual e ação principal sobre branco em bordô. | Preservar menu, busca e filtros, 404, fallback de cópia e tiles, lightbox e retorno ao topo. Sem novas cópias ou gradientes decorativos. |

Em Formação a leitura empilha em 360 e 390 px. Em 768 px os tópicos e a foto usam a composição vigente em duas colunas, com títulos e descrições empilhados em cada tópico. A partir de 1024 px permanecem as três colunas de número, título e descrição. O Header mantém sua transição em 1280 px. Os controles mantêm nomes, foco, ordem e indicação além da cor. Para texto normal vale 4,5:1. Para texto grande e limites funcionais, 3:1 quando aplicável. [Padrão de acessibilidade](../standards/accessibility.md)

## Aceite visual

- CA-V01. Formação apresenta uma faixa inicial bordô, corpo branco, cinco tópicos e foto com o mesmo conteúdo, seis categorias operáveis e painel ativo bordô.
- CA-V02. Retirar o número redundante sobre a foto. Link de etapas, rótulo da categoria e idade permanecem visíveis, com informação equivalente em superfície sólida nas seis categorias.
- CA-V03. O CTA do Hero fica completo em 768 × 1024, com foco visível, margem em relação à dobra, foto sem perda relevante de enquadramento e destino /matriculas.
- CA-V04. As capturas comparativas nos cinco tamanhos demonstram o recorte. Avaliar diferença de hierarquia antes de inferir efeito sobre usuários.
- CA-V05. Usar o ensaio de teclado e a matriz de contraste da prévia na revisão de design. Validar teclado, reflow a 320 px, zoom, leitor de tela, movimento reduzido e contraste nos builds resultantes antes do aceite de qualidade.

## Aprovação G2

Elessandro / EPMDEVTECH aprovou G2 em 13/12/2026 na conversa de revisão. A aprovação abrange o corpo branco de Formação, a retirada do número redundante, a altura da foto do Hero entre 768 e 1023 px e o CTA dourado com seus estados de interação. A validação assistiva completa permanece registrada como pendência, com os critérios de entrega na SPEC-043. [Comparação da prévia e medições](../docs/audits/audit-60-30-10/design-review/README.md)

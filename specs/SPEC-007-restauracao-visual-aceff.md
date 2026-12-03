# SPEC-007 — Restaurar a direção de arte premium da ACEFF

```yaml
id: SPEC-007
title: Restaurar a direção de arte premium da ACEFF
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
updated: 2026-11-24
discovery: DISC-007
design: DESIGN-007
adrs: [ADR-0002]
related: [SPEC-004, SPEC-005, SPEC-006, TASK-010]
```

O enquadramento da TASK-009 e a configuração das prévias produziram diferenças em relação à direção de arte aprovada. A restauração recupera as composições de referência e mantém as melhorias de enquadramento que preservam os assuntos das fotos. Abrange hero, galeria, superfícies fotográficas, mural e a retirada de “A ACEFF em quadra” da home. Formulários, identidade institucional, rotas públicas, SEO, infraestrutura, dependências e publicação ficam fora do escopo de mudanças.

## Requisitos

| ID | Requisito |
| --- | --- |
| RF-01 | Restaurar a estrutura do hero de `93aaf1b` com ajustes fotográficos localizados para preservar rostos, integrantes e taça. |
| RF-02 | Recuperar a seleção editorial de seis posições, adaptar filtros sem vazios, conservar CTA condicionado ao acervo, rota completa e visualizador integral. |
| RF-03 | Integrar as fotos das seções e do blog às composições e apresentar as legendas editoriais confirmadas abaixo das imagens. |
| RF-04 | Disponibilizar uma prévia local com galeria e as três artes reais do mural no mesmo build. Preservar os requisitos públicos vigentes de elegibilidade de fotos e marcas. |
| RF-05 | Retirar “A ACEFF em quadra” e sua navegação local, preservar os links existentes para `/campeonatos` e retirar o aviso interno da galeria. |
| RNF-01 | Preservar tokens, tipografia, contraste AA, foco, controles por teclado, dimensões explícitas, prioridade e variantes responsivas. Usar fotografias reais do acervo e conservar os originais. |
| RNF-02 | Preservar os modos atuais, o build estático público, suas rotas e metadados, e o fluxo existente de Docker, Cloudflare e GitHub Actions. A prévia combinada serve apenas à revisão autorizada em loopback na porta `5219`. |
| RNF-03 | Comparar resultados no navegador, documentar variações de enquadramento e revisar o efeito sobre carregamento e estabilidade no mesmo ambiente. |

## Critérios de aceite

| ID | Verificação |
| --- | --- |
| CA-01 | Comparar o hero com `93aaf1b` nos nove viewports. Conferir tipografia, título central, blocos, ações, identidade, rostos, equipe e taça. Registrar eventual troca de fotografia com motivo e evidência da limitação do arquivo anterior. |
| CA-02 | Confirmar seis imagens distintas na prévia. Em desktop, inspecionar destaque vertical à esquerda, duas horizontais acima de uma horizontal na coluna direita e duas horizontais na base. Conferir enquadramentos, proporções e ausência de caixas ou fundos artificiais, inclusive em tablet, mobile, filtros e galeria completa. |
| CA-03 | Exercitar os seis filtros, o estado vazio, o CTA para `/galeria`, as setas, Escape e o retorno de foco. Comparar a foto ampliada com o arquivo integral. Verificar código de resposta, HTML estático, canonical e sitemap de acordo com a elegibilidade da rota. |
| CA-04 | Inspecionar todas as superfícies fotográficas públicas e da prévia, incluindo Sobre, Formação, Treinos, listagem de notícias e artigo. Conferir proporção, recorte, legenda, largura, ausência de fundos de preenchimento e ausência de distorção. |
| CA-05 | Decodificar os PNGs originais da Vertys, Primato e Omegasat na prévia combinada, verificar dimensões, proporções, estabilidade e alinhamento. Conferir que as marcas pendentes e as fotos exclusivas da prévia ficam fora do HTML, do JavaScript e dos arquivos do build público. |
| CA-06 | Verificar a ausência da seção redundante, dos seus CTAs e do aviso interno da galeria. Navegar para `/campeonatos` pelo cabeçalho e pelo rodapé, inclusive em telas estreitas. Conferir links, console e falhas de mídia nas rotas afetadas. |
| CA-07 | Anexar capturas antes e depois em 320×568, 375×667, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 e 1920×1080. Inspecionar as capturas, registrar resultados, evidências, arquivos e limitações no relatório. |
| CA-08 | Executar lint, formatação, tipos, auditoria de design, conteúdo, Vitest, Playwright e builds público e de prévia. Conferir contraste, teclado, foco, ausência de overflow e comportamento de carregamento. |

## Riscos e dependências

- A foto horizontal do hero contém duas fileiras de pessoas na área em que o texto fica centralizado. A geometria precisa ser validada nos nove viewports antes de aceitar o enquadramento.
- Alguns originais são quadrados ou verticais, e há pessoas junto às bordas. A curadoria pode recorrer a outro registro do acervo autorizado para a prévia quando o recorte exigido comprometer seu assunto.
- As três artes locais estão disponíveis em `build/sponsor-input`. A galeria e as marcas seguem os contratos das SPEC-004 e SPEC-005 para publicação pública. As mudanças de apresentação substituem somente as decisões afetadas da SPEC-006, após a aprovação desta proposta.

## Plano para a TASK-010

Recuperar o hero seletivamente, encaixar a curadoria editorial, remover as caixas fotográficas e a seção redundante e habilitar a prévia local combinada. Os pontos de entrada previstos são os componentes da home e do blog, o inventário fotográfico, a configuração e os scripts existentes das prévias e os testes diretamente afetados. Validar CA-01 a CA-08 com o relatório de auditoria e submeter a implementação ao G5.

## Aprovação

G3 aprovado por Elessandro / EPMDEVTECH em 2026-11-24. A execução segue na [TASK-010](../tasks/TASK-010-restauracao-visual-aceff.md).

Implementação local registrada na [auditoria](../docs/audits/PREMIUM_VISUAL_RESTORATION.md). A revisão G5 está pendente na [REV-009](../reviews/REV-009-restauracao-visual-aceff.md).

## Verificação de 2026-12-03

Aceite da restauração visual no recorte local apresentado. A retirada posterior de Competições e a navegação por páginas seguem as SPECs 014 e 019. [Parecer G5](../reviews/REV-009-restauracao-visual-aceff.md#aceite-de-2026-12-03).

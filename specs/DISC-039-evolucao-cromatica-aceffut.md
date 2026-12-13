# DISC-039 — Evolução cromática incremental da Aceffut

```yaml
id: DISC-039
title: Evolução cromática incremental da Aceffut
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-13
created: 2026-12-13
updated: 2026-12-13
related: [DESIGN-039, SPEC-043, ADR-0002]
```

## Problema e público

Famílias que chegam a Formação precisam distinguir o método de ensino da escolha por idade. No build público 439dfc9, metodologia, painel ativo e rodapé concentram 69,65% da área de interface em vinho ou vermelho. Na Home, a composição já oferece 66,75% de superfícies claras e 30,18% de vermelho. A 768 × 1024, o CTA do Hero terminava em y=1015. Pais e responsáveis são o público prioritário da consulta. Atletas, professores, patrocinadores e comunidade esportiva usam as mesmas rotas públicas. [Auditoria e baseline](../docs/audits/audit-60-30-10/README.md)

| Tarefa do usuário | Resultado procurado |
|---|---|
| Conhecer o método | Entender como o treino funciona e reconhecer onde consultar as etapas |
| Encontrar uma turma | Identificar idade, categoria selecionada e a ação de consultar vagas |
| Iniciar contato | Encontrar Matrículas na Home e seguir ao canal existente |
| Reconhecer a instituição | Encontrar escudo, fotografias reais e identidade consistente |

## Escopo e limites

- Priorizar Formação, CTA contextual da Home e tokens diretamente ligados às duas áreas. Manter shell, oito rotas, textos, regras de publicação, dados e destinos de ação.
- Preservar React/Vite, Tailwind CSS 4, SSG, arquivos de marca, fotografias e tipografia vigente. A aplicação pública segue os gates G1, G2 e G3.
- Usar 60–30–10 como direção de composição. Compartilhar a medição normalizada e a composição total da interface. Manter neutros e cores de sistema.
- Deixar compactação dos filtros e alinhamento tipográfico para avaliação futura. Horários, equipe, mapa, novo canal de matrícula e mudança estrutural da Home estão fora do recorte proposto.

## Sucesso e hipóteses

| Indicador | Baseline | Condição de sucesso |
|---|---|---|
| Formação, interface da página inteira | 25,58% branco/off-white e 69,65% vermelho, média de cinco larguras | Predominância de superfície clara no corpo do método, redução do vermelho por largura e painel ativo reconhecível |
| CTA Hero 768 × 1024 | 56 px de altura, fim em y=1015 | CTA integralmente dentro da dobra, preservar foto, texto e destino |
| Rotas e reflow | Oito URLs no sitemap e zero overflow em 50 cenários | Preservar as oito URLs e zero overflow nos mesmos cenários |
| Acessibilidade | Axe sem violações no recorte a 390 px | Estado e foco distinguíveis, pares AA, ensaios automatizados e verificação manual |

> ⚠️ Hipótese: o corpo claro ajuda responsáveis a distinguir método e categorias. Validar em G2 com a comparação e uma tarefa de consulta por idade. A medição de área só mostra a mudança de composição.

> ⚠️ Hipótese: o único CTA dourado dá destaque à ação contextual do Hero sem concorrer com o CTA fixo do Header. Validar rótulo, ação percebida e dobra em mobile e tablet durante a revisão.

A direção fornecida pelo responsável técnico orienta a proposta. Homologação da cor oficial do escudo, desempenho em produção e descoberta por famílias reais permanecem sem evidência nesta etapa.

## Aprovação G1

Elessandro / EPMDEVTECH aprovou G1 em 13/12/2026 na conversa de revisão do escopo. O recorte aprovado abrange Formação, o CTA contextual da Home e os tokens diretamente envolvidos. As escolhas visuais estão em revisão no [DESIGN-039](DESIGN-039-evolucao-cromatica-aceffut.md).

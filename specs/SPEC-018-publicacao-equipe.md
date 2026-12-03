# SPEC-018 — Publicação da equipe oficial

```yaml
id: SPEC-018
title: Publicação da equipe oficial
owner: EPMDEVTECH
created: 2026-12-02
updated: 2026-12-02
status: verified
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-02
discovery: DISC-017
design: DESIGN-017
adrs: [ADR-0002]
tasks: [TASK-021]
```

## Contexto e objetivo

O catálogo oficial está vazio e o build padrão inclui o carrossel demonstrativo. O objetivo é impedir a distribuição dos perfis fictícios no pacote público e preservar a apresentação na prévia comercial. A entrega não cria cadastros oficiais nem modifica seu desenho.

Substitui a autorização de publicação dos perfis fictícios da SPEC-017. As autorizações de galeria e marcas daquela SPEC continuam vigentes.

## Requisitos

- **RF-01:** selecionar os perfis oficiais cadastrados para todos os modos e usar a demonstração só na prévia combinada quando o catálogo estiver vazio.
- **RF-02:** mostrar ou omitir seção, atalhos e retratos aplicando a mesma seleção no cliente e na geração estática.
- **RNF-01:** reutilizar layout, componentes e navegação por teclado aprovados no DESIGN-016.
- **RNF-02:** manter o pacote público livre dos registros demonstrativos e preservar a arquitetura estática.

## Critérios de aceite

- **CA-EQ-01:** com catálogo oficial vazio, o build padrão omite a seção, os links, os registros demonstrativos no HTML e no JavaScript e os retratos do pacote público.
- **CA-EQ-02:** a prévia combinada opt-in mantém o carrossel, o aviso e os atalhos acessíveis. Perfis oficiais autorizados têm prioridade quando cadastrados.
- **CA-EQ-03:** galeria, formação, notícias, patrocinadores e matrícula preservam seu comportamento e seus destinos.
- **CA-EQ-04:** cliente e HTML pré-renderizado recebem a mesma seleção, e o pacote copia somente os retratos demonstrativos selecionados.

## Escopo, riscos e dependências

Sem dados oficiais, a Home segue da metodologia à galeria. A inclusão futura da equipe depende de cadastro validado e autorização de uso dos retratos. Um desacordo entre HTML e JavaScript poderia deixar atalhos órfãos ou manifestar dados fictícios no pacote.

Escopo limitado à seleção e distribuição da equipe em React/Vite e Cloudflare Workers, conforme ADR-0002. Novos perfis, domínio, redesign, deploy e outras fases ficam fora desta entrega. G3 aprovado na conversa de execução em 2026-12-02.

## Verificação de 2026-12-03

Aceite da seleção de Equipe nos dois modos. Perfis e retratos demonstrativos ficam na prévia combinada. [Parecer G5](../reviews/REV-019-publicacao-equipe.md#aceite-de-2026-12-03).

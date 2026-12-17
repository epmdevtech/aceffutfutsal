# ADR-0005 — Movimento no indicador da linha do tempo de Notícias

```yaml
id: ADR-0005
title: Movimento no indicador da linha do tempo de Notícias
status: accepted
date: 2026-12-16
deciders: [Elessandro / EPMDEVTECH]
related: [ADR-0002, ADR-0004, SPEC-050]
```

## Contexto

O Timeline fornecido usa `framer-motion` para ligar a barra decorativa à rolagem. A listagem precisa estar disponível no HTML estático e continuar acessível com movimento reduzido. A ADR-0004 rege a entrada dos elementos editoriais.

## Decisão

Usar `framer-motion` somente no indicador solicitado, em um módulo de cliente com carregamento tardio na rota Notícias e condicionado à preferência de movimento. O componente compartilhado renderiza grupos, marcadores e cards em HTML. O módulo converte o progresso da área da timeline em escala vertical de um preenchimento decorativo. A mudança da dimensão do conteúdo mantém a altura da linha vinculada à listagem. [Referência de useScroll](https://motion.dev/docs/react-use-scroll)

O indicador estático atende o HTML inicial, movimento reduzido e indisponibilidade da animação. A QA deve confirmar que o pacote fica fora do JavaScript inicial do portal e medir os bytes comprimidos e as requisições antes do G5.

Decisão aprovada no G3 da SPEC-050 em 16/12/2026.

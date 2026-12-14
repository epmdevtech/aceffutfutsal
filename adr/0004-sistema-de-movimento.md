# ADR-0004 — Controlador compartilhado para revelação por rolagem

```yaml
id: ADR-0004
title: Controlador compartilhado para revelação por rolagem
status: accepted
date: 2026-12-14
deciders: [Elessandro / EPMDEVTECH]
supersedes: null
superseded_by: null
related: [ADR-0002, DISC-041, DESIGN-041, SPEC-045]
```

## Contexto

O Scroll Reveal precisa usar os mesmos estados e regras nos componentes compartilhados pelo HTML estático e pelo navegador. O checkout usa React com Vite e pré-renderização por rota. Os links de páginas carregam documentos completos, e a aplicação também precisa lidar com fragmentos, restauração do histórico e montagem de rota pelo React. Uma falha preexistente em observadores do retorno ao topo e do mapa pode desmontar a aplicação. [Baseline](../docs/audits/scroll-reveal/README.md)

## Decisão

Elessandro / EPMDEVTECH aceitou a integração nativa no G2 do DESIGN-041 em 2026-12-14. [Registro do aceite](../specs/DESIGN-041-scroll-reveal.md#6-aprovação-g2)

- Declarar o efeito nos componentes existentes. Centralizar os tokens e efeitos em CSS e manter a lógica de elegibilidade, interseção e limpeza em um único controlador TypeScript. A integração React no layout inicializa o controlador para o conteúdo de rota e registra os efeitos declarados no DOM ativo.
- Usar uma única instância de `IntersectionObserver` para revelação por raiz de rota ativa. Soltar cada alvo após revelá-lo e limpar os recursos ao desmontar ou substituir a raiz. Preservar o estado da página que o navegador restaurar do cache de navegação. `BackToTop` e `LocationMap` têm ciclos próprios, ligados às suas funções.
- Manter conteúdo visível no HTML estático e em caso de falha. Todo preparo visual depende de inicialização bem-sucedida, preferência de movimento e posição abaixo da dobra. Foco e fragmento concluem o efeito de imediato. Usar CSS para o estado final em movimento reduzido e cancelar ativações em andamento.
- Manter os estados de componentes interativos sob responsabilidade dos próprios componentes. Efeitos em conteúdo atualizado por filtro, aba ou modal só entram em um contêiner estável com elegibilidade verificada. A entrada da decoração da Hero é um caso explícito do mesmo sistema, independente do observador de conteúdo.

## Alternativas avaliadas

| Alternativa | Motivo |
| --- | --- |
| Controlador local por componente | Repete a gestão de estado, a proteção de foco e a limpeza a cada integração |
| Biblioteca de animação | Introduz custo de entrega e dependência de manutenção para comportamentos cobertos pelas APIs nativas e pelo CSS |
| Sistema compartilhado nativo | Centraliza elegibilidade e recuperação de falhas. Requer testes de montagem, desmontagem e navegação pelo histórico |

## Consequências

O catálogo e os estados podem ser verificados em um lugar. As integrações precisam manter as marcações em alvos sem mudança de identidade durante filtros e abas. A qualidade do movimento, o custo do controlador e os casos de restauração no navegador passam pelo piloto antes da expansão. [DISC-041](../specs/DISC-041-scroll-reveal.md) · [DESIGN-041](../specs/DESIGN-041-scroll-reveal.md) · [SPEC-045](../specs/SPEC-045-piloto-scroll-reveal.md)

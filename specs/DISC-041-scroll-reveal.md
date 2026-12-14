# DISC-041 — Scroll Reveal nas rotas públicas

```yaml
id: DISC-041
title: Scroll Reveal nas rotas públicas
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-14
created: 2026-12-14
updated: 2026-12-14
related: [SPEC-043, SPEC-044, SPEC-045, ADR-0002, ADR-0004, DESIGN-041]
```

## 1. Problema

As páginas usam a mesma identidade esportiva, mas os blocos editoriais, as fotografias e as coleções chegam à tela sem um ritmo de entrada compartilhado. As transições existentes pertencem a interações específicas. A oportunidade é conectar as seções com movimento discreto, mantendo a leitura e o caminho para Matrículas disponíveis desde a abertura.

## 2. Contexto e usuários

| Usuários | Tarefa | Critério de percepção |
| --- | --- | --- |
| Pais e responsáveis | Entender a formação, encontrar o polo e consultar matrícula | Encontrar rapidamente os textos e contatos em uma tela pequena |
| Atletas e comunidade | Percorrer fotos, notícias e informações esportivas | Reconhecer a identidade do clube e navegar entre conteúdos com o teclado ou por toque |
| Professores e apoiadores | Entender a atuação da Aceffut e localizar o contato | Distinguir as informações prioritárias e reconhecer as marcas |

A divergência de stack está registrada na auditoria. O briefing menciona Astro. O projeto e o checkout usam React 19, Vite 6, React Router e pré-renderização estática. A decisão pedida no G1 abrange o uso da stack vigente. [ADR-0002](../adr/0002-stack-frontend-ssg.md) · [Inventário e matriz preliminar](../docs/audits/scroll-reveal/README.md)

## 3. Restrições

- Preservar a fotografia, o enquadramento, os textos, a geometria final e o CTA da Hero aprovados para a SPEC-044. Testar movimento inicial somente em um detalhe decorativo.
- Propor um sistema compartilhado com a API nativa de interseção e CSS. Manter o HTML legível por padrão e preservar as regras de publicação do catálogo.
- Links essenciais, campos, controles do mapa e da galeria, avisos e alvos de foco e âncora precisam responder imediatamente. Em movimento reduzido, aplicar o estado visual final desde a abertura.
- Usar as rotas existentes. Preservar imagens originais, metadados, cores e tipografia. Manter o fluxo de revisão e publicação do projeto.

## 4. Indicadores de sucesso

| Indicador | Linha de base | Alvo e verificação |
| --- | --- | --- |
| Conteúdo inicial | Oito rotas públicas com HTTP 200 e H1 no Chromium sem JavaScript | Preservar conteúdo, navegação e contatos estáticos. Validar também a primeira dobra com script atrasado, falho e indisponível |
| Comportamento quando falta a API de interseção | Home e Matrículas perderam o `main` após erro nos observadores existentes | As oito rotas retêm o conteúdo e o console fica sem exceções. Nas duas rotas afetadas, validar também navegação e alternativas estáticas |
| Leitura e interação | 48 cenários automáticos, sem overflow horizontal ou exceções de página no cenário normal | Cobrir seis tamanhos, zoom de 200%, orientação horizontal, teclado, foco, âncoras e preferência de movimento reduzido |
| LCP e CLS de laboratório | Home móvel em 1,680 s de LCP. Notícias em 2,548 s. Maior CLS mediano de 0,0681 | Comparar antes e depois com o mesmo perfil e as mesmas condições. Referências de 2,5 s e 0,1. Preservar os candidatos a LCP das primeiras dobras e tratar 2,548 s como condição anterior ao piloto |
| Custo e estabilidade | 127.212 bytes de transferência de JavaScript por navegação na amostra representativa. Long tasks registradas na carga | Medir bytes, requisições, long tasks, fluidez e retenção de memória em navegações sucessivas. Depender das APIs já disponíveis no navegador |
| Ritmo visual e repetição | Efeitos locais de interação, sem sistema global | Comparar piloto e baseline em gravação. Revelar cada alvo uma vez por instância de rota e manter o estado ao rolar de volta ou usar controles |

## 5. Hipóteses e riscos

> **Hipótese.** Entradas curtas abaixo da dobra ajudam a perceber o início de cada seção. Um desenho breve do traço tático e uma máscara fotográfica pontual podem reforçar a linguagem da Aceffut. Validar com gravações do piloto em desktop e celular e revisão humana.

- A legenda ou a fotografia pode se tornar candidata a LCP em um tamanho diferente. A elegibilidade depende da primeira dobra, da mídia e da largura. O G2 deve registrar as superfícies protegidas e as simplificações móveis.
- O diagnóstico sem JavaScript comprova que o HTML e os títulos chegam. Lightbox, seleção de categoria, cópia e mapa têm interações dependentes de JavaScript. A proposta é preservar o acesso estático à informação e às ações equivalentes, como endereços e links de rota ou contato, e testar os controles interativos com JavaScript.
- O ensaio de carga bloqueou origens externas. INP de campo, uso de memória entre rotas e fluidez durante scroll aguardam a verificação do piloto. A amostra de Notícias requer reteste comparável antes de atribuir qualquer regressão.

## 6. Escopo inicial

1. **Piloto na Home.** Testar Fade Up no texto institucional, máscara angular na foto editorial abaixo da dobra, Stagger nas informações dos polos e Line Reveal em um traço decorativo da Hero. O CTA, as rotas dos polos e a fotografia principal ficam disponíveis desde o início.
2. **Falha preexistente.** Cobrir a ausência de `IntersectionObserver` na Home e em Matrículas. Propor a proteção mínima em `BackToTop` e `LocationMap` junto dos critérios do piloto, com teste de regressão.
3. **Expansão.** Após o QA do piloto e os gates aplicáveis, aplicar a matriz aprovada às oito rotas atuais a partir de uma única integração. Verificar também o 404 e os modos condicionais, respeitando as regras de publicação.

Ficam fora do escopo migração de framework, novas rotas, alterações de acervo ou destino de CTA, refatoração das interações existentes e publicação.

## 7. Aprovação G1

| Campo | Registro |
| --- | --- |
| Aprovador | Elessandro / EPMDEVTECH |
| Estado | Aprovado em 2026-12-14 |
| Decisão | Aprovados o recorte do piloto em React/Vite e a proteção da Home e de Matrículas quando a API de interseção estiver ausente |
| Etapa seguinte | DESIGN-041 e SPEC-045 aprovados. Piloto validado para revisão G5. [REV-046](../reviews/REV-046-piloto-scroll-reveal.md) |

## Handoff — 2026-12-14 — DISC-041

```yaml
task: null
spec: SPEC-045
from: Discovery
to: Elessandro / EPMDEVTECH
state: parcial
```

- **Feito.** Baseline conferido, inventário das oito rotas, matriz preliminar, registro da divergência de stack e aprovação do G1.
- **Pendente.** Revisão G5 do piloto da [SPEC-045](SPEC-045-piloto-scroll-reveal.md).
- **Decisão aprovada.** Usar React/Vite conforme a ADR-0002 e validar o piloto antes de expandir a cobertura.
- **Riscos.** Exceções de interseção preexistentes, LCP móvel de Notícias próximo à referência e elegibilidade da mídia variável por viewport.
- **Próximo passo.** Revisar as evidências da [TASK-049](../tasks/TASK-049-piloto-scroll-reveal.md) no G5.
- **Arquivos.** Este DISC, o [relatório de auditoria](../docs/audits/scroll-reveal/README.md), `PROJECT.md` e `knowledge/stack.md`. O relatório referencia o script e os dados coletados antes da retomada.

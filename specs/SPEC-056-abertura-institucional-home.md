# SPEC-056 — Abertura institucional da Home

```yaml
id: SPEC-056
title: Abertura institucional da Home
status: implemented
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-17
updated: 2026-12-17
tasks: [TASK-061]
```

## Contexto, objetivo e escopo

Introduzir uma abertura curta inspirada no Stroke Interlock Logo Preloader exclusivamente na primeira visita à Home (`/`) por sessão da aba. A TASK foi executada diretamente por solicitação do responsável e adapta a descrição de Astro para a stack vigente do projeto (React 19 + Vite + CSS + SVG nativo), sem nova dependência. Fora do escopo: redesign da Home, outras rotas, alteração de SEO, conteúdo, Header, Hero, Footer, fotografias e Scroll Reveal compartilhado.

## Requisitos

| ID | Requisito |
| --- | --- |
| RF-01 | Exibir camada fixa `BrandPreloader` com fundo `#420609`, dois contornos SVG complementares em ouro `#c9a454` e off-white `#faf8f4`, escudo oficial `/images/brand/aceff-crest-v2.webp` e wordmark `ACEFFUT` (ACE off-white, FFUT dourado) em Barlow Condensed 700. |
| RF-02 | Preservar a sequência: entrada diagonal 3D dos contornos, encaixe com overshoot, revelação do escudo, deslocamento lateral e revelação letra a letra (stagger 35 ms), cortina wine subindo até 3000 ms. |
| RF-03 | Executar apenas em `/` sem hash, sem `back_forward`, sem `prefers-reduced-motion`, com `sessionStorage` gravável na chave `aceffut:brand-intro:v1`. Falha de sessão, escudo ou API mantém a Home acessível. |
| RNF-01 | Não bloquear interação (`pointer-events: none`), interromper por Escape, teclado, foco, ponteiro, toque, roda ou rolagem; limpar listeners, atributo e overlay via `animationend` ou timeout de 3600 ms. |
| RNF-02 | Adiar o início do controlador de Scroll Reveal enquanto a intro estiver ativa, sem ocultar H1, foto ou CTA; sem overflow; sem requisições externas; usar transform/opacity. |

## Critérios de aceite

| ID | Verificação |
| --- | --- |
| CA-01 | Playwright em 390 × 844 e 1440 × 900 confirma execução única, duração configurada de 3 s, reload/retorno sem repetição, rota interna e âncora sem intro. |
| CA-02 | Movimento reduzido e JavaScript desativado preservam a Home; falha do escudo e timeout de segurança removem o overlay; Escape, Tab e roda interrompem. |
| CA-03 | Header, Hero, Scroll Reveal e ausência de overflow/erros permanecem íntegros; suíte direcionada sem regressão. |
| CA-04 | Evidência visual em 390 × 844 e 1440 × 900 registrada em `.sdd/evidencias/brand-preloader/`. |

## Riscos e dependências

Sem dependências novas. Sem aprovação G5 humana até o fechamento desta entrega; o aceite permanece pendente em [REV-057](../reviews/REV-057-brand-preloader.md).

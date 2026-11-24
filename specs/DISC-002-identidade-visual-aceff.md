# DISC-002 — Identidade visual e qualidade do protótipo ACEFF

```yaml
id: DISC-002
title: Identidade visual e qualidade do protótipo ACEFF
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
updated: 2026-11-24
related: [DISC-001, DESIGN-002, SPEC-002, TASK-005]
```

## Problema

O protótipo usa âmbar para ações e destaques em todas as rotas, embora o escudo de referência seja predominantemente vinho, vermelho escuro e branco. A repetição de ornamentos, ícones e copy promocional reduz a distinção entre ações, conteúdo institucional e registros esportivos.

## Contexto e usuários

| Público | Necessidade |
| --- | --- |
| Pais e responsáveis | Entender a formação, localizar a ACEFF e encontrar o canal de interesse em matrícula pelo celular |
| Atletas e comunidade | Consultar fotos, notícias e competições e compartilhar artigos |
| Instituição e apoiadores | Avaliar se o protótipo representa a ACEFF com precisão e se identifica como proposta comercial onde houver dados pendentes |
| EPM DevTech | Validar a qualidade visual e técnica e manter o fluxo editorial estático |

Não foram realizadas entrevistas. As necessidades vêm do briefing comercial e dos fluxos de [DISC-001](DISC-001-site-institucional.md). A auditoria avalia apresentação, qualidade e veracidade, sem inferir autoria a partir de traços estéticos.

## Referências e restrições

- Escudo original `icon-acefut.jpg` e derivada WebP já usada no site. As referências digitais propostas constam em [DESIGN-002](DESIGN-002-refinamento-identidade-aceff.md).
- A hierarquia, a ordem das seções, as rotas, as funções e a arquitetura existente são a base da intervenção.
- Dados de atletas, calendário, equipe técnica, apoiadores, títulos e metodologia oficial exigem confirmação antes de publicação como fatos. O contato institucional permanece disponível para consultas.
- Fotografias e marcas de terceiros seguem o inventário e as autorizações de uso existentes. As capturas de QA com fotos ficam fora do Git.

## Como verificar o sucesso

| Sinal | Evidência esperada |
| --- | --- |
| Marca reconhecível em todas as rotas | Estilos computados para ações e superfícies, escudo existente e comparação visual |
| Ações claras e operáveis | CTAs comerciais tipográficos, ícones funcionais com nome acessível, foco e teclado testados |
| Conteúdo confiável | Revisão das alegações públicas e conferência de rascunhos, metadados e títulos no HTML |
| Protótipo apto para apresentação | Mesmos fluxos, verificação em nove larguras, regressão automatizada e relatório de QA |

## Pendências e aprovação G1

Elessandro / EPMDEVTECH aprovou o diagnóstico G1 em 2026-11-24 na conversa da TASK-005. Códigos oficiais de marca, autorizações de publicação de mídia e dados institucionais pendentes seguem como confirmação externa. O diagnóstico técnico e as evidências estão no [relatório](../docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md).

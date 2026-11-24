# DISC-005 — Redundância entre atletas e galeria

```yaml
id: DISC-005
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
related: [DESIGN-005, SPEC-005, TASK-008]
```

## Problema e público

Na home, a seção “Atletas da ACEFF” apresenta quatro fotografias já acessíveis na galeria imediatamente seguinte. A primeira seção não oferece perfis ou conteúdo editorial próprio. As duas seções ocupam 6.750 px a 390 px de largura e 1.966 px a 1366 px na linha de base. [Diagnóstico](../docs/audits/GALLERY_EDITORIAL_REFACTOR.md)

Famílias e visitantes precisam reconhecer a formação, os jogos e as conquistas em fotografias reais. Quem procura imagens de atletas precisa continuar encontrando essa categoria e conseguir ampliar as fotos. A ACEFF precisa revisar a seleção e as autorizações de uso por imagem.

## Sucesso observável

- Uma única apresentação fotográfica na home, com cinco a oito fotos distintas, altura inferior à soma das duas seções atuais e categoria Atletas preservada.
- Fotografias com seleção intencional, filtros acessíveis, ampliação e navegação por teclado. A matriz compara as oito larguras do briefing.
- Percurso direto da seleção editorial ao restante do acervo quando houver conteúdo aprovado que justifique uma página própria.

## Escopo e decisão aberta

Consolidar `#galeria` e o conteúdo fotográfico de atletas, reutilizar o lightbox e ajustar navegação e SSG onde necessário. As fotografias originais, as demais seções, o mural de apoiadores e a infraestrutura ficam fora do escopo.

O acervo tem 12 registros visualmente distintos, dos quais seis são candidatos à seleção da home. A proposta de `/galeria` depende da confirmação de um acervo aprovado que amplie materialmente a seleção. Autorizações por foto aguardam confirmação da ACEFF.

**G1** · Aprovado por Elessandro / EPMDEVTECH em 2026-11-24.

# DISC-043 — Rodapé editorial da Aceffut

```yaml
id: DISC-043
title: Rodapé editorial da Aceffut
status: approved
owner: EPMDEVTECH
approved_at: 2026-12-16
related: [DESIGN-044, SPEC-048]
```

## Diagnóstico para G1

O rodapé em `f1316fe` ocupa o layout compartilhado em `src/app/routes.tsx`. O componente é `src/components/layout/Footer.tsx`. Em desktop, os quatro grupos competem pelo mesmo peso visual. O escudo mede 48 px, os títulos têm pouco destaque e Pilares ocupa uma coluna própria. Instagram, endereço, polos, aviso de horários e vagas e crédito já constam no rodapé. A rota ativa usa `getNavigationCurrent`.

O build público enumera oito URLs em `dist/sitemap.xml`: Home, Sobre, Formação, Galeria, Apoiadores, Matrículas, Notícias e a matéria `metodologia-iniciacao-ao-rendimento`. O layout também atende a rota de erro. A prévia acrescenta destinos conforme a elegibilidade do conteúdo. Polos é uma âncora de Matrículas. O endereço é derivado de `locationPoints[0]`.

O código existente usa React, Vite, TypeScript e Tailwind com HTML pré-renderizado. A Hero tem geometria tática. O Header tem estado compacto adaptativo e contorno dourado. O sistema existente já oferece Scroll Reveal e variantes de máscara para imagens. O retorno ao topo é uma instância compartilhada. A Home já tem CTA de matrículas na Hero e em Polos, e Matrículas tem jornada própria. A proposta mantém essas chamadas e não inclui pre-footer global.

A auditoria usa o perfil `default`, os gates Universal SDD, os comandos do `package.json` e cinco projetos no Playwright padrão. A consulta ao Git encontrou apenas hooks de exemplo. Evidências recuperadas em [footer-editorial](../docs/audits/footer-editorial/README.md).

## Público e resultado esperado

Famílias precisam chegar a Matrículas e aos polos. A comunidade esportiva precisa localizar as páginas do portal e o contato institucional. O sucesso será avaliado pela leitura dos grupos em desktop e mobile, pela preservação dos destinos elegíveis e pelo acesso ao conteúdo por teclado e sem JavaScript.

**Hipótese de design.** Reunir os links em um grupo de navegação e aproximar Matrículas do contato torna o rodapé mais fácil de percorrer. A proposta será revista no G2.

## Aprovação (G1)

| Campo | Registro |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-12-16 |
| Evidência | Resposta “aprovado” ao pedido de aprovação do G1 do rodapé editorial. |

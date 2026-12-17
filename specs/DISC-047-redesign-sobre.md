# DISC-047 — Redesign de Sobre a Aceffut

```yaml
id: DISC-047
status: approved
owner: EPMDEVTECH
created: 2026-12-17
approved_at: 2026-12-17
task_request: ACEFFUT-ABOUT-REDESIGN
```

## Problema e público

Famílias, atletas e pessoas que consultam a história da associação encontram em `/sobre` a apresentação dos idealizadores, os marcos e os pilares. Hoje a foto dos idealizadores fica separada da introdução, os marcos são apresentados em lista e as fotos dos pilares aparecem abaixo das descrições. O redesign aproxima cada fotografia de seu contexto e facilita a leitura cronológica.

## Escopo

- **Idealizadores.** Composição editorial em duas colunas no desktop, com introdução e nomes de Ironei e Joel junto à fotografia existente. Usar divisor dourado, recorte de 8 px e moldura deslocada bordô e dourada. Conferir rostos e troféu em todos os tamanhos.
- **Marcos.** Exibir os três registros em linha do tempo horizontal no desktop e vertical no celular. Preservar datas, precisão do ano estadual, descrições, leis, links e elegibilidade do catálogo. Reutilizar Scroll Reveal.
- **Pilares.** Accordion com os três textos aprovados, primeiro aberto por padrão e fotografia correspondente. Formação usa a foto do treino. Integração familiar usa a foto da comunidade. Para Esporte e comunidade, a proposta usa a foto de competição `/images/championships/conquista-trofeu.webp`, já aprovada no catálogo. Preservar os textos alternativos e as legendas existentes das fotos institucionais. Manter leitura com JavaScript desabilitado.
- **Limites.** Preservar indicadores, cabeçalho, rodapé, SEO, navegação, âncoras, originais e demais rotas. Entrega local, sem commit, push, merge ou deploy.

## Referências visuais e dependências

- Os três PNGs indicados em `/home/elessandro/Imagens/aceffutsal/Sobre` foram conferidos. `Fundadores da Aceffut com troféu-1.png` define a composição clara com texto à esquerda e moldura bordô e dourada atrás da foto. `Linha do tempo da Aceffut-2.png` define a faixa bordô, datas douradas e a linha contínua. `Pilares da Aceffut no futsal-3.png` define o accordion de três itens e a fotografia com legenda à direita. As referências definem a composição desktop. O briefing define o comportamento móvel, as fontes, a escala e o conteúdo que deve vir dos catálogos existentes.
- Elessandro / EPMDEVTECH confirmou a stack da [ADR-0002](../adr/0002-stack-frontend-ssg.md). A entrega usa React, Vite e pré-renderização estática, com TypeScript, Tailwind, CSS nativo, `PhotoFrame` e o controlador de movimento existentes.
- O perfil ativo é `default`, autonomia A2. A documentação será concisa e os gates G1, G2, G3 e G5 terão registros próprios.

## Verificação prevista

Build e typecheck, Playwright focado em `/sobre`, capturas em 390×844, 768×1024 e 1440×900, conferência de foco, teclado, movimento reduzido, conteúdo sem JavaScript, links legislativos, enquadramento, contraste e overflow. Rodar Impeccable apenas em `/sobre` na porta registrada 5219, se disponível.

As referências de comportamento vigentes são [SPEC-010](SPEC-010-sobre-aceff.md), [SPEC-020](SPEC-020-historia-institucional.md), [SPEC-021](SPEC-021-pilares-institucionais.md) e [SPEC-051](SPEC-051-sistema-fotografico.md).

## Aprovação G1

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 à proposta de G1 com a stack atual. O [DESIGN-048](DESIGN-048-redesign-sobre.md) segue para G2.

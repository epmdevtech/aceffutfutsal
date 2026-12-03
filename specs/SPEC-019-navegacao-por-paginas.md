# SPEC-019 — Navegação por páginas e Home compacta

```yaml
id: SPEC-019
owner: EPMDEVTECH
created: 2026-12-02
status: verified
approved_at: 2026-12-02
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-018
design: DESIGN-018
adrs: [ADR-0002]
tasks: [TASK-022]
```

Manter React, Vite e SSG de acordo com ADR-0002. Esta SPEC atualiza os destinos aprovados na SPEC-009 e os pontos de entrada da SPEC-012, além da localização na interface definida na SPEC-018. O histórico dos artefatos continua rastreável. As regras de autorização de mídia e conteúdo se aplicam em cada modo.

| Critério | Resultado verificável |
| --- | --- |
| CA-NAV-01 | Cabeçalho e rodapé apontam para páginas dedicadas. Header desktop, painel móvel e demais páginas usam o catálogo comum de destinos, a mesma ordem relativa e o estado ativo. |
| CA-NAV-02 | A Home contém Hero, faixa institucional e rodapé. Metodologia e consulta de categorias passam a Formação. Matrícula, polos e FAQ passam a Matrículas. A Aceffut, Equipe elegível, Notícias, Galeria e Apoiadores têm seus endereços. |
| CA-NAV-03 | Visita direta e recarga entregam HTTP 200, título, H1, canonical e conteúdo HTML em cada rota disponível. Rotas ausentes retornam 404. Registro React, build estático, sitemap e navegação aplicam a mesma elegibilidade. A prévia continua com `noindex`. |
| CA-NAV-04 | Consulta de categoria preenche Matrículas em navegação direta e após recarga. Voltar/Avançar, teclado, foco, skip link, contraste e movimento reduzido passam no QA previsto. |
| CA-NAV-05 | Links antigos com fragmento da Home encaminham o visitante ao novo destino no navegador. Testar a abertura direta do link e retorno pelo histórico. Em uma área sem acesso, a 404 ou o destino alternativo previsto fornece um caminho de saída. |
| CA-NAV-06 | Galeria, notícias, carrossel, cópia de mensagem, FAQ, polos e mural mantêm as interações aplicáveis. Os testes de equipe confirmam que o build público com catálogo vazio omite fotos, aviso, conteúdo e rota de demonstração. |

Mapeamento de compatibilidade de URLs antigas: `/#hero` → `/`, `/#sobre` → `/sobre`, `/#formacao` → `/formacao`, `/#categorias` → `/formacao#categorias`, `/#equipe` → `/equipe` se disponível ou `/sobre`, `/#galeria` → `/galeria` se disponível ou `/`, `/#patrocinadores` → `/apoiadores`, `/#matricula` → `/matriculas`, `/#localizacao` → `/matriculas#localizacao` e `/#faq` → `/matriculas#faq`. O navegador faz o encaminhamento porque fragmentos pertencem à URL do cliente. Links de acessibilidade, como `#main-content`, continuam funcionando dentro de cada página.

G1, G2 e G3 aprovados na conversa pelo responsável em 2026-12-02.

## Verificação de 2026-12-03

Aceite da navegação por páginas no recorte local apresentado. [Parecer G5](../reviews/REV-020-navegacao-por-paginas.md#aceite-de-2026-12-03).

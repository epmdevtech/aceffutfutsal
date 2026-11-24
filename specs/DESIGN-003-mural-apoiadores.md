# DESIGN-003 — Composição do mural de apoiadores

```yaml
id: DESIGN-003
status: superseded
superseded_by: DESIGN-004
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-003
related: [DESIGN-002, SPEC-003, TASK-006]
created: 2026-11-24
level: AA
```

## Composição

A seção mantém a posição na home e a âncora `#patrocinadores`. Use superfície suave no entorno e uma grade branca, com divisores neutros de 1 px e sem elevação. Em mobile, mantenha duas colunas inclusive para nomes longos. A grade passa a três colunas a partir de 768 px, quatro a partir de 1024 px e cinco a partir de 1536 px.

As células dão o mesmo peso visual às marcas. Uma caixa de mídia fixa e responsiva centraliza logotipos horizontais, quadrados e verticais. Use `object-fit: contain`, dimensões intrínsecas declaradas e carregamento lazy. Sem marca disponível ou se o arquivo falhar, a célula mantém as dimensões e exibe o nome em tipografia neutra. Quando houver destino HTTPS validado, a célula é um link acessível com nome que identifica a marca, foco bordô e hover discreto.

## Estados e texto

| Estado | Apresentação |
| --- | --- |
| Com marcas aprovadas | “Quem fortalece o nosso futsal” e “Empresas e instituições que acreditam no esporte e contribuem para a formação de atletas.” Grade de marcas autorizadas |
| Sem marcas aprovadas | “Apoiadores da ACEFF” e bloco de captação. A seção preserva a navegação por âncora |
| Demonstração local opt-in | Bloco identificado como “Demonstração do mural de marcas”. Uma nota curta informa que os nomes servem à revisão visual. Sem indicação de vínculo oficial, badges, categorias ou links de registros pendentes |
| Logotipo indisponível | Nome da marca aprovado em tipografia neutra, dentro da mesma célula |
| Captação | “Sua marca também pode fazer parte dessa história.”, “Apoie a formação esportiva e aproxime sua empresa da comunidade do futsal de Toledo.” e “SEJA UM APOIADOR” em bordô, com destino `#matricula` |

## Validação visual

- Capturas pareadas a 375, 390, 768, 1024, 1366 e 1920 px.
- Verificar foco não obstruído, nomes acessíveis, contraste, reflow, integridade das proporções e reserva de espaço nos estados real e demonstrativo. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Verificar superfícies sólidas, divisores neutros, CTA tipográfico e comportamento sem interação automática.

## Aprovação G2

Aprovado por Elessandro / EPMDEVTECH em 2026-11-24 na conversa da TASK-006.

A composição foi substituída pelo [DESIGN-004](DESIGN-004-vitrine-de-apoiadores.md).

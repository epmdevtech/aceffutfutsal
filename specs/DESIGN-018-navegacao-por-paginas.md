# DESIGN-018 — Navegação por páginas e Home compacta

```yaml
id: DESIGN-018
owner: EPMDEVTECH
created: 2026-12-02
status: approved
approved_at: 2026-12-02
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-018
level: AA
```

Ordem do menu global em desktop e celular: **Início · A Aceffut · Formação · Equipe¹ · Notícias · Galeria · Apoiadores**. **Matrículas** é a ação principal, sempre no cabeçalho e disponível no painel móvel. O rodapé reaproveita os mesmos rótulos e endereços para seus atalhos. O painel móvel usa a mesma ordem. A condição de Equipe se aplica a todos os pontos de navegação.

| Destino | URL | Conteúdo e ação |
| --- | --- | --- |
| Início | `/` | Hero e faixa institucional com os dados já exibidos. “Informações sobre matrículas” abre Matrículas e “Conheça a Aceffut” abre A Aceffut. O rodapé encerra a página. |
| A Aceffut | `/sobre` | Apresentação atual da instituição, idealizadores e valores já exibidos. Próximo passo contextual para Formação. |
| Formação | `/formacao` | Metodologia, etapas e consulta de categorias. “Consultar turma” abre Matrículas com a categoria selecionada. |
| Equipe¹ | `/equipe` | Carrossel atual. A prévia comercial usa os dez retratos fictícios e o aviso existente enquanto o catálogo oficial estiver vazio. |
| Notícias | `/noticias` | Listagem e matérias existentes em `/noticias/:slug`. |
| Galeria | `/galeria` | Galeria completa existente com filtros, navegação por teclado e fotos ampliáveis. O menu leva ao acervo completo. |
| Apoiadores | `/apoiadores` | Mural e chamada para apoiar. O CTA leva ao canal institucional que atende essa solicitação. Nesta entrega, a rota de entrada para o canal atual é Matrículas, com o destino de Instagram existente. |
| Matrículas | `/matriculas` | Interesse em matrícula e contato em primeiro lugar, polos em seguida e perguntas frequentes ao final. Preserva Instagram, mensagem pronta e cópia manual. |

¹ A disponibilidade da Equipe segue a SPEC-018. Catálogo oficial elegível torna a página acessível nos dois modos. Catálogo oficial vazio mantém Equipe e os dez retratos fictícios na prévia comercial, com aviso. `/equipe` responde 404 no build público sem catálogo oficial. A Galeria conserva sua condição de disponibilidade conforme o acervo completo publicado.

### Composição e interação

- Home em ordem vertical com cabeçalho, Hero com faixa integrada e rodapé. As páginas internas usam cabeçalho, título próprio, seção ou conjunto relacionado de seções existentes e rodapé. Em Formação, Matrículas e Equipe, o título e a hierarquia de subtítulos identificam o contexto.
- Preservar brasão, Barlow Condensed, paleta bordô/dourado/off-white, largura editorial e padrões de botões do design system. Usar o mesmo padrão de cabeçalho nas páginas existentes e nas novas, com item atual perceptível por estilo e `aria-current="page"` no link que corresponde à página. Em uma matéria, destacar o contexto de Notícias visualmente e usar o breadcrumb para a posição exata.
- Aplicar o breakpoint atual de 1280 px. Verificar o cabeçalho na menor largura desktop com a lista completa. Abaixo dele, menu acionado por botão com rótulo, `aria-expanded` e `aria-controls`, ordem de Tab previsível, foco visível e retorno ao botão com Escape. Conferir contraste, alvos de 44 px, foco livre do cabeçalho fixo e ausência de overflow de 320 a 1920 px. [WCAG 2.2 — Navegação consistente](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html) · [WAI-ARIA APG — Navegação expansível](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/)

### Jornadas e estados

- **Família:** Início → Formação → categoria → Matrículas. A seleção via URL usa o ID conhecido da categoria, como `/matriculas?categoria=sub-11`. Ao abrir diretamente ou atualizar, a mensagem usa a categoria válida. Um valor ausente ou desconhecido abre Matrículas com a mensagem geral.
- **Apresentação comercial:** Início → Equipe → carrossel com aviso. A regra de disponibilidade vale também para links diretos. Em caso de URL indisponível, a 404 atual oferece retorno a Início.
- **Consulta do polo:** Matrículas → endereços e mapa. Durante carregamento, com mapa indisponível ou JavaScript desativado, nome, endereço e link externo continuam disponíveis. O retorno do contato e da cópia de mensagem segue as interações da SPEC-012.
- **Acesso direto:** título e conteúdo essencial são pré-renderizados, com links HTML para navegar. A galeria e o carrossel mantêm seus padrões de carregamento. Quando não houver fotos publicáveis para a galeria completa, aplicar a condição de rota e navegação.

G1, G2 e G3 aprovados na conversa pelo responsável em 2026-12-02.

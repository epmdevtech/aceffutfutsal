# Resumo executivo · Aceffut

**GO COM RESSALVAS para avaliação humana do plano.** A Aceffut já é reconhecível pelo escudo vinho, pelas fotografias de quadra e pelo título condensado da Home. O público encontra uma oferta concreta de formação para 5–17 anos e um destino visível de matrícula. O problema de composição mais claro está na página de Formação: a explicação do método e a escolha de categoria ocupam campos escuros sucessivos. A primeira intervenção a prototipar é dar superfície clara ao corpo do método e manter a categoria ativa em vinho.

**O que a medição mostrou.** Oito rotas públicas, cinco viewports, dois tipos de captura e dois estados de recuperação. Na média com peso igual por rota pública e tamanho, a interface das páginas inteiras teve **59,33% branco/off-white, 36,52% vermelho, 0,17% família dourada, 2,77% neutros e 1,21% outras cores**. Incluindo as mídias, as mesmas famílias ficaram em 50,45%, 30,99%, 0,50%, 11,07% e 6,99%, respectivamente. As mídias representaram em média 16,18% da área total. Na Home, sem mídia, branco/vermelho chegaram a **66,75%/30,18%**. Em Formação, **25,58%/69,65%**. A galeria teve 46,43% de área de mídia. Em páginas curtas o rodapé pesa mais. A sensibilidade máxima ao deslocamento da grade amostral foi de 3,06 pontos percentuais; diferenças pequenas no ouro devem ser lidas com cautela. [Medições e metodologia](04-color-distribution.md)

**Paleta e direção.** As artes do escudo contêm vinhos profundos, incluindo #380104 e #3F0102. A primária digital é #700C12; o Hero usa #790E20, o rodapé #420609 e os textos #252122 ou #17100F. Há dois dourados existentes, #D0AE5F e #C6A04A. Preservar o bordô digital, manter o header branco e testar o ouro existente com texto grafite em um único CTA sobre vinho. O branco deve continuar a organizar leitura, fotografias e marcas de patrocinadores. Não há manual localizado que homologue os HEX como oficiais. [Inventário e marca](03-color-inventory.md)

**Acessibilidade e jornada.** Nas dez páginas/estados de rota a 390 px, axe não encontrou violação automática. Seta do Hero e número sobre foto em Formação exigiram análise de contexto. Branco sobre o bordô atual atinge 12:1; branco sobre o dourado #D4AF37 fica abaixo de 3:1. Houve retorno de foco ao fechar menu e lightbox, recuperação textual de busca vazia e alternativa à cópia. Os 50 cenários não tiveram overflow horizontal. Consulta a horários, aula experimental e matrícula terminam em conversa externa; o build não inclui perfis públicos de professores nem arquivo próprio de conquistas. [Acessibilidade](05-accessibility-audit.md) · [Jornadas](02-current-state-as-is.md)

## Avaliação do recorte

Sequências de cinco valores correspondem, na ordem, às verificações do [critério prévio](README.md). As notas avaliam a evidência disponível.

| Dimensão | Nota | Parcelas e justificativa | Evidência |
|---|---:|---|---|
| Identidade visual | 8/10 | 2+2+2+2+0. Marca e fotos consistentes; falta referência cromática homologada. | marca.csv, Home e documentação de marca |
| Consistência cromática | 7/10 | 2+2+1+1+1. Shell comum; primárias concorrentes, dois dourados e neutros duplicados. | Inventário por linha e cores computadas |
| Hierarquia visual | 8/10 | 2+2+1+2+1. H1 e ação distintos; método extenso e filtros precedem informação procurada em telas pequenas. | Capturas de Formação e Notícias |
| Design System | 8/10 | 2+1+2+2+1. Primitivas, estados e integração CSS-first existentes; alias accent e documentação acumulam decisões de várias fases. | globals.css, DESIGN_SYSTEM.md |
| Acessibilidade | 7/10 | 2+1+2+2+0. Pares de texto sólidos favoráveis, controles avaliados por amostra e teclado funcional; sem sessão atual de leitor de tela. | Matriz de contraste e interactions.json |
| Responsividade | 9/10 | 2+2+1+2+2. Sem overflow nos cinco tamanhos. A 768 o CTA do Hero chega à borda inferior da dobra. | dom.json e Home a 768 px |
| Experiência do usuário | 8/10 | 2+2+2+2+0. Identidade, idade, polos e encaminhamento estão claros; agenda e professores dependem de contato/publicação. | Rotas Sobre, Formação e Matrículas |
| Visibilidade dos CTAs | 9/10 | 2+2+2+2+1. Header mantém acesso a Matrículas, mas a foto alta desloca o CTA contextual no tablet. | Home a 390 e 768 px, caixas do DOM |

**Sete lacunas:** zero P0, duas P1, quatro P2 e uma P3. As P1 são autorização da referência cromática e hierarquia da Formação. Ganhos rápidos: aprovar a matriz de pares permitidos e centralizar #514744 sem alterar a aparência. Outra verificação de baixo esforço é julgar a informação sobre a foto antes de redesenhá-la. O roadmap organiza fundação → componentes → jornadas → validação. [Backlog](09-prioritized-backlog.md) · [Roadmap](10-implementation-roadmap.md)

**Dependências e riscos.** A instituição precisa confirmar a paleta e os usos autorizados de ouro; o responsável de design deve escolher CTA creme ou dourado e a organização do método. Mudar --accent globalmente pode comprometer links e filtros sobre branco. Conteúdo público autorizado e imagens idênticas são pré-condições da comparação visual. A porta local já atendia outra prévia, portanto o navegador executou uma cópia isolada do build público via interceptação. Mapa online, produção, leitores de tela e conversão real ficam sem conclusão nesta etapa. O G2 e a SPEC de implementação seguem para decisão humana. [Validação e handoff](11-validation-strategy.md)

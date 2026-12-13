# Roadmap condicionado a aprovação

O backlog é a ficha de execução de cada tarefa, com arquivos, prioridade, esforço relativo, riscos, aceite e testes. As ondas abaixo definem a sequência de dependências e o ponto em que o responsável pode interromper a evolução sem misturar mudança de cor com regressão de comportamento.

| Onda | Itens e sequência | Entrega revisável e gate |
|---|---|---|
| 1 · Fundação | B01 → primeira parte de B05 → B03. Confrontar escudo e papéis com a instituição, verificar o número em cada foto e documentar práticas de contraste. | G1 confirma jornadas e conteúdo. Em G2, aprovar amostras nos cinco tamanhos, método claro e variantes de CTA. Em G3, aprovar SPEC e limites, inclusive exceções à SPEC-002. Depois migrar aliases equivalentes e comparar cores computadas. |
| 2 · Elementos compartilhados | Concluir B03 e executar B04. Validar shell, link ativo, header, menu, botão secundário, cards, footer e retorno ao topo com a mesma matriz de estados. | Diff de componente em página clara e escura. Registrar a opção de CTA escolhida e os consumidores de cada token. |
| 3 · Páginas e jornadas | B02 e eventual correção de B05. Depois B06 e, por último, B07. Percorrer Home → Formação → Matrículas, Sobre, Galeria, Notícias/artigo e Apoiadores. Conferir as rotas condicionais somente no modo autorizado. | Comparar cada página com a captura do mesmo viewport. Evidenciar consulta por idade, vagas, localização, artigo, patrocínio e recuperação de 404. Decidir sobre filtros com base no teste de descoberta. |
| 4 · Validação | V01 após as mudanças aceitas. Repetir medições e testar nos limites dos breakpoints, com JS e em HTML pré-renderizado. | G5 com review humano de design e código, riscos remanescentes e handoff. A decisão de release tem fluxo próprio. |

Se G2 optar pelo CTA creme, encerrar B04 com a decisão registrada. Se o conteúdo do acervo mudar durante os ensaios, gerar novo baseline com o mesmo catálogo antes da comparação. A redução de vermelho em Formação deve preservar a identificação da categoria e o caminho de consulta.

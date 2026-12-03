# REV-024 — Jornada de Matrículas

- [SPEC-023](../specs/SPEC-023-jornada-matriculas.md)
- [TASK-026](../tasks/TASK-026-jornada-matriculas.md)
- [DESIGN-022](../specs/DESIGN-022-jornada-matriculas.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Escopo

O [build público local](http://127.0.0.2:5219/matriculas) mostra a chegada genérica. Na [prévia com SUB-17](http://localhost:5219/matriculas?categoria=sub-17), o painel exibe a categoria escolhida, o link “Ver outras categorias” e o modelo de mensagem com a indicação preenchida.

## Evidências de QA

- O Playwright cobre a chegada pela Home, a categoria desconhecida, a ida à Formação por teclado, a escolha das categorias, a recarga, o retorno pelo histórico, a cópia integral e a alternativa manual. O teste do Instagram intercepta o destino e confirma que a nova aba abre sem acesso à janela de origem.
- Os 40 casos Playwright passaram no build público e os 40 passaram na prévia Docker, em cinco tamanhos de tela.
- O HTML de cada build contém o link para as categorias, a orientação de contato e a instrução para preencher a idade. O Playwright verifica os links da página estática com JavaScript desativado.
- A inspeção em 320, 390, 768, 1440 e 1920 px confirmou um alvo de 44 px, foco visível e ausência de overflow horizontal. O contraste foi de 12,00:1 para o link e seu contorno e 6,01:1 para o texto de instrução. As capturas desktop e mobile registram a composição dos dois estados.
- TypeScript, ESLint, Prettier, auditoria de design e 51 testes Vitest passaram.
- Capturas e logs locais em `.sdd/evidencias/matriculas/`. A avaliação com leitor de tela específico fica para a revisão G5.

### Revalidação em 2026-12-03

Os dois contêineres foram reativados e responderam com HTTP 200 em `/matriculas`. Os 40 testes Playwright de Formação, Home e prerender passaram em cada ambiente, nas cinco larguras configuradas. A seleção cobriu a chegada pela Home, consulta de categorias, abertura do Instagram, cópia e alternativa manual, navegação por teclado e acesso sem JavaScript.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da jornada de Matrículas no recorte local apresentado. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)

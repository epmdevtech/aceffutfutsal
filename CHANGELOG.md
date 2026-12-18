# CHANGELOG.md

Todas as mudanças relevantes do Universal SDD são registradas aqui.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o
versionamento segue [SemVer](https://semver.org/lang/pt-BR/), com a ressalva de
que, antes de `1.0.0`, a API documental pode mudar.

---

## [Não publicado]

### Adicionado

- Sistema tipográfico global com Barlow Condensed 700/800 e Source Sans 3 Variable 400–700, fontes locais com preloads e licenças OFL, tokens globais em `@theme`, medida de leitura de 68 ch nos artigos e teste E2E de tipografia.
- Cabeçalho global adaptativo com estados padrão e compacto, efeito fosco, linha dourada e histerese entre 80 e 24 px, com fallback sem `IntersectionObserver`, suporte a movimento reduzido e suspensão durante o menu móvel.

### Alterado

- O cabeçalho mantém a reserva estável de altura para evitar deslocamento de layout e preserva menu, foco, Escape, CTA, âncoras e retorno ao topo. A verificação de folga da âncora de Formação considera a altura corrente do cabeçalho.
- As fotos editoriais elegíveis compartilham o recorte de 8 px. A galeria completa usa de uma a quatro colunas, miniaturas responsivas e acesso ao original pelo HTML, com ampliação em diálogo quando disponível.
- A rota Sobre ganhou composição editorial para os idealizadores, linha do tempo responsiva e accordion de pilares com fotografias do acervo.
- A rota Apoiadores ganhou uma composição editorial para os resultados esportivos e sociais e uma faixa de patrocínio com mensagem copiável, feedback acessível e acesso ao Instagram.

## [1.1.0] — 2026-12-15

### Adicionado

- Entrada de conteúdo por rolagem nas oito rotas públicas e no conteúdo elegível da prévia, com suporte a movimento reduzido e preservação do foco.

### Alterado

- Formação ganhou abertura bordô, metodologia em fundo branco e categorias com nome e idade em texto sólido.
- A Home passou a destacar o CTA de Matrículas em dourado e ajustou a altura da foto do Hero em tablets para exibir a ação na primeira dobra.
- A Hero ganhou composição angular com elementos gráficos decorativos e enquadramento adaptado por tamanho de tela.

### Corrigido

- A Galeria, a Equipe e a localização preservam seu conteúdo quando os observadores do navegador falham.
- A capa de Notícias reserva o espaço que ocupa antes de carregar, mantendo o conteúdo de Imprensa na posição prevista.

## [1.0.0] — 2026-12-07

### Adicionado

- Site institucional da ACEFF Futsal, blog estático em Markdown e fluxo de interesse em matrícula.
- Build pré-renderizado, ambiente Docker e workflows para validação e publicação.
- Verificações de identidade, conteúdo e regressão visual nas rotas públicas.

### Alterado

- Home com síntese institucional, indicadores confirmados, notícias, fotografias, apoiadores e polos.
- Matrículas com consulta por categoria, mensagem copiável, Instagram e rotas para os dois polos. Apoiadores com orientação de patrocínio e mensagem própria.
- Cabeçalho e rodapé com destinos definidos pelo catálogo de cada build e navegação por teclado revisada.

### Corrigido

- Contraste, nomes acessíveis e hierarquia de títulos da home.
- Anúncio da próxima foto na galeria e foco na confirmação e no reinício do formulário.
- Seleção de imagens responsivas na seção Sobre.
- Identidade bordô e vinho, CTAs tipográficos e acabamento editorial no protótipo comercial.
- Resposta HTTP 404 para rotas e artigos ausentes no build estático.
- Meta description duplicada no HTML inicial das rotas válidas e descrição genérica residual na página 404.

### Planejado

- Perfis de rigor adicionais.
- Linter de artefatos SDD (IDs, campos mínimos, links).
- Verificador de rastreabilidade SPEC → TASK → REVIEW.
- Checagem de gates em CI.

---

## [0.1.0] — 2026-11-23

### Adicionado

- Núcleo normativo: `UNIVERSAL_SDD_FRAMEWORK.md`.
- Protocolo operacional comum para pessoas e agentes de IA: `AGENTS.md`.
- Pontos de entrada para ferramentas: `CLAUDE.md`, `GEMINI.md`, `COPILOT.md`.
- Estado canônico inicial do projeto: `PROJECT.md`.
- Documentação do framework em `docs/`:
  `getting-started`, `architecture`, `agents`, `workflows`, `knowledge-base`,
  `bootstrapping`, `governance`, `best-practices`, `faq`.
- Padrões em `standards/`: `ux-ui`, `design-system`, `accessibility`, `testing`,
  `quality-gates`.
- Catálogo de papéis em `agents/`.
- Fluxos em `workflows/`: `feature`, `bugfix`, `spike`, `release`.
- Perfis de rigor em `profiles/`: `lean`, `default`, `strict`.
- Templates executáveis em `templates/`.
- Base de conhecimento inicial em `knowledge/`.
- Diretórios operacionais `specs/`, `tasks/`, `reviews/`, `adr/`.
- `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `ROADMAP.md`.

### Decisões

- `ADR-0001` — adoção do Universal SDD como processo de desenvolvimento do projeto.

# Auditoria visual e de engenharia da ACEFF Futsal

## Resumo executivo

A TASK-005 partiu de `c18880f` e aplicou a direção aprovada em G1, G2 e G3 em 2026-11-24. O protótipo passou a usar bordô para ações, vinho na navegação, superfícies claras para leitura e fotos originais como principal referência visual. As ordens das seções, rotas públicas, interações e arquitetura SSG foram preservadas. [DISC-002](../../specs/DISC-002-identidade-visual-aceff.md) · [DESIGN-002](../../specs/DESIGN-002-refinamento-identidade-aceff.md) · [SPEC-002](../../specs/SPEC-002-auditoria-identidade-aceff.md)

A análise avalia qualidade de uso e manutenção. Os padrões encontrados não permitem determinar a autoria da interface.

## Achados e intervenções

| Gravidade e área | Evidência na base | Correção e forma de verificação | Estado |
| --- | --- | --- | --- |
| Alta · Identidade cromática | `globals.css` define `#f59e0b` e `#d97706`. Ações, filtros, foco e destaques usam classes `amber-*`. `index.html` repete a cor na seleção e o gerador SSG aplica âmbar em títulos. O escudo original de 150 × 150 tem vinho, vermelho profundo e branco | Mapeamento semântico no CSS e aliases Tailwind 4. Bordô no CTA, vinho em navegação e rodapé, seleção discreta e tema sincronizado. Validação estática e por estilos computados | Implementado |
| Alta · Acessibilidade | Na paleta de referência, contorno `#700C12` sobre vinho tem 1,39:1. O divisor `#E4DCDD` tem 1,35:1 contra branco. Nenhum serve sozinho como contorno funcional nos respectivos fundos | Foco claro no vinho e bordô em superfície clara. Borda de campo usa `#71686A`. Testes de navegação, foco, estados e contraste dos tokens | Implementado |
| Alta · Conteúdo e veracidade | O artigo publicado descreve futsal de base. Três artigos estão em rascunho, incluindo resultados e citações pendentes. Hero e rodapé usavam “Mais que futsal, formação para a vida”. A seção de apoiadores continha texto voltado à validação interna de marcas | Título descritivo no hero, exemplos de formação sinalizados, legendas de galeria com descrições observáveis e vínculos de marcas marcados para confirmação. FAQ orienta o contato e os rascunhos continuam excluídos. Slogan e alegações pendentes requerem confirmação | Implementado |
| Média · Gradientes e efeitos | Cabeçalho tem degradê inicial e blur após rolagem. Hero usa texto em degradê e elementos de destaque. Os componentes incluem sombras fortes, overlays, cápsulas e caixas repetidas | Superfícies sólidas, sobreposição uniforme no hero, divisores finos e composições abertas em formação, metodologia, atletas, FAQ e apoiadores. Cards preservados onde agrupam notícia ou foto | Implementado |
| Média · Ícones e CTAs | `HeroSection`, `CompetitionsSection` e `EnrollmentSection` incluem ChevronRight ou Send em ações textuais. Menu, galeria, FAQ, busca, cópia e compartilhamento têm ícones com função identificável | Retirada de setas e ícones decorativos das ações comerciais e curadoria de Lucide nos controles. Teste do DOM, conteúdo e pseudo-elementos. Ícones funcionais de navegação, ampliação, busca, compartilhamento, mapa e cópia preservados | Implementado |
| Média · Edição e tipografia | Caixa alta, rastreamento forte e rótulos acima de títulos reaparecem em várias áreas. “Desenvolvido com excelência por” e “jornada dos filhos” são exemplos de ênfase genérica. Metadados e React repetem textos em lugares distintos | Revisão de títulos, CTAs, mensagens de matrícula, legenda, FAQ, endereço e metadados. Datas editoriais em DD/MM/AAAA, mantendo o datetime ISO. O artigo já publicado mantém o texto e a data de publicação | Implementado |
| Média · Roteamento e SEO | `AppRoutes` encaminha rota desconhecida para a home. No Vite Preview, uma rota inexistente e um slug inexistente retornaram HTTP 200 e título da home sem JS. Artigo tem estado ausente em React | Página de recuperação em React e HTML, `noindex`, HTTP 404 na prévia e configuração `404-page` no Wrangler. As páginas existentes mantêm canonical próprio. Teste de acesso direto e de artigo não publicado | Implementado |
| Média · Engenharia e dependências | `motion` está no manifesto sem importação encontrada em `src`. `cn`, `clsx` e `tailwind-merge` formam uma cadeia com uso encontrado apenas em teste. Menu e FAQ incluem classes de animação que precisam de confirmação no CSS compilado | Retirados `motion`, `clsx`, `tailwind-merge`, `cn` e os testes do helper excluído. `formatDate` ganhou consumidores em notícia e build. TypeScript strict, Zod e regras de usuários preservados | Implementado |
| Média · SSG e runtime | A base injeta HTML estático no elemento raiz. O cliente usa `createRoot` e monta a aplicação. O mapa embutido depende de uma origem externa | A home pré-renderiza o próprio hero e oferece links de acesso sem JavaScript. Estilos editoriais do artigo são compartilhados entre o HTML estático e React. Mapa isolado nos testes de recursos locais | Implementado |
| Baixa · Scaffolding | A busca dirigida em fontes, arquivos públicos e configuração por marcas de geradores, logos padrão e lorem ipsum não encontrou ocorrências | Checagem estática na fonte e nos templates de saída. Sem evidência de marca de gerador ou favicon padrão. Comentários de navegação e estrutura redundantes foram reduzidos | Inspecionado |
| Média · Processo | O checklist de release ainda registra a validação da `main` como pendente. CI e Quality de `c18880f` passaram na `main` | Atualizar a evidência no checklist quando houver escopo de manutenção da release. Produção, domínio e licença permanecem como pendências registradas | Dívida documental reportada |

## Marca e iconografia

A derivada `public/images/brand/logo.webp` é a versão em uso no cabeçalho e no rodapé. O escudo original no diretório disponibilizado apresenta vinho, vermelho escuro e branco. A marca e as imagens mantêm o tratamento original dos arquivos. Os papéis da paleta e os contrastes calculados constam no [design system](../DESIGN_SYSTEM.md).

Phosphor oferece variações de peso. Hugeicons separa o renderizador React e o pacote de ícones. Lucide permite importações por componente, controle de tamanho e espessura e já é a família da aplicação. A implementação mantém Lucide para reduzir dependências e padronizar o uso onde há função. [Phosphor React](https://github.com/phosphor-icons/react) · [Hugeicons](https://github.com/hugeicons/hugeicons) · [Lucide React](https://lucide.dev/guide/react)

## Linha de base e validação

- O código base passou em lint, Prettier, TypeScript e Vitest. Foram 40 testes em seis arquivos.
- O build gerou um bundle JavaScript de 464.102 bytes e um CSS de 55.804 bytes, ambos sem compressão nessa medida. O benchmark pós-mudança usará a mesma forma de medição.
- Chromium 159.0.8154.6 abriu quatro rotas em nove larguras (320, 375, 390, 414, 768, 1024, 1366, 1440 e 1920 px). Em 36 combinações, a leitura inicial registrou zero ocorrências de overflow horizontal, imagens locais quebradas, resposta local HTTP 4xx/5xx ou erros e avisos no console. O mapa lazy e a disponibilidade externa não foram exercitados nessa passagem.
- A 1366 px, o navegador computou âmbar no CTA do hero em `oklch(0.769 0.188 70.08)` e a meta de tema em `#7a0c14`. A leitura encontrou 22 elementos com fundo em gradiente na home e um por página interna, todos no mesmo estado de carregamento inicial. O inventário inclui tratamentos sobre foto e decoração.
- As quatro rotas públicas exibiram título e H1 no preview com JavaScript desligado. As páginas de rota e artigo ausentes reproduziram o fallback descrito acima.
- O JSON e oito capturas de página inteira, a 390 e 1366 px, ficaram em `/tmp/aceff-task005-c18880f/`. O diretório local guarda material de QA com fotografias e fica fora do Git.
- CI e Quality verdes em `c18880f` na `main` registram o comportamento anterior à TASK-005. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45385161632) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45385161599)

## Validação do refinamento

- `pnpm audit:design` verifica utilitários quentes, gradientes, tema, resíduos de template e anomalias determinísticas em texto público. A análise limita verificações de texto em Markdown aos posts publicados e preserva sintaxe de código. A etapa foi incluída no workflow CI, também chamado pelo deploy.
- Playwright verifica as quatro rotas em nove larguras, cores computadas, foco, hover, ativo, filtros, menu, DOM dos CTAs, gradientes, overflow, imagens locais, falhas HTTP e console. Os testes originais preservam matrícula, galeria, FAQ, notícias e SSG. As capturas, relatórios e traces de falha mantêm a configuração de Quality.
- ESLint, Prettier, TypeScript strict, validação de conteúdo, build, auditoria estática e 39 testes de Vitest passaram localmente. A alteração em utilitários retirou dois testes de `cn` e acrescentou um caso de `formatDate`. A suíte de produto passou a verificar as regressões de identidade e roteamento em Playwright.
- Os dois cenários Playwright passaram com 71 testes cada. Quatro instâncias do caso de larguras adicionais são omitidas de propósito, pois as quatro larguras extras são verificadas numa única execução.
- A checagem final do blog passou em 10 testes nos cinco projetos, incluindo cópia e anúncio do link copiado. O Lighthouse de acessibilidade marcou 100 nas três páginas internas. Em Campeonatos, o ajuste de H3 para H2 no rodapé eliminou o achado de hierarquia.
- Orca em Chromium a 390 px anunciou o link de salto, os estados do menu e da FAQ, a abertura do diálogo, a nova foto e a validação do primeiro campo. O teste de foco confirmou o retorno à miniatura e o foco na mensagem preparada, com formulário sintético e pop-up simulado como bloqueado.
- O Docker construiu a imagem de preview com Node 22 e pnpm 10.33.0 em modo congelado. O contêiner local serviu as quatro páginas, sitemap e robots.txt com HTTP 200 e o rascunho com HTTP 404 e `noindex`. Wrangler 3.114.17 passou em `deploy --dry-run` com os assets finais.

## Arquivos e evidências

- Identidade e componentes em `src/styles/globals.css`, `src/components/layout/` e `src/features/`. Conteúdo e mensagens em `src/data/faq.ts` e nos componentes. Os 29 arquivos originais em `public/` permanecem sem alterações. O único novo ativo é a derivada WebP do hero para telas altas e estreitas, gerada do original com um recorte central equivalente ao enquadramento CSS.
- HTML e SEO em `index.html`, `scripts/generate-pages.ts`, `vite.config.ts` e `wrangler.jsonc`. A geração da derivada fica em `scripts/process-images.py`. Checagens em `scripts/audit-design.ts`, `tests/e2e/`, `tests/unit/utils.test.ts` e no workflow CI existente.
- Escopo, aprovação e processo em `specs/`, `tasks/`, `PROJECT.md`, [design system](../DESIGN_SYSTEM.md), [deploy](../DEPLOYMENT.md) e [Stack](../../knowledge/stack.md).

## Comparação visual e performance

Foram produzidas 16 capturas de página inteira, nas mesmas quatro rotas, em 390 e 1366 px, Chromium 159.0.8154.6, fontes de sistema e movimento reduzido. A comparação preserva o hero com fotografia, a sequência da home, a listagem com destaque, a composição do artigo e o estado vazio em Campeonatos. A apresentação remove os chips repetidos, os gradientes, o brilho, a elevação ornamental e os ícones redundantes. Capturas e folhas de comparação ficam em `/tmp/aceff-task005-c18880f/` e `/tmp/aceff-task005-refined/`, fora do Git.

| Medida de laboratório da home | Base | Refinamento |
| --- | --- | --- |
| LCP móvel simulado | 1,71 s | 2,98 s |
| LCP desktop simulado | 0,87 s | 0,85 s |
| Performance móvel e desktop | 93 e 99 | 93 e 99 |
| TBT móvel e desktop | 276 ms e 37 ms | 131 ms e 34 ms |
| CLS móvel e desktop | 0 e 0 | 0 e 0 |
| Acessibilidade automatizada no Lighthouse | 100 e 100 | 100 e 100 |
| JavaScript do build sem compressão | 464.102 bytes | 437.840 bytes |
| CSS do build sem compressão | 55.804 bytes | 27.515 bytes |
| Arquivo do hero baixado no perfil móvel | 199.726 bytes | 99.132 bytes |

Lighthouse 13.4.0, Vite Preview e throttling simulado nos dois perfis. O relatório base não identificou o recurso fotográfico como o candidato a LCP. O relatório refinado identifica a foto pré-renderizada como LCP e confirma que ela foi descoberta no HTML inicial. Os tempos de laboratório variam. O LCP móvel de 2,98 s supera o limite de 2 s da SPEC-001, por isso o critério de preservação de desempenho móvel permanece pendente. A foto menor, o CSS e o JavaScript reduzidos e o CLS zero são resultados separados.

A primeira medição do refinamento indicou contraste de 4,47:1 nas faixas etárias e nome acessível divergente do texto visível nas miniaturas. As faixas passaram para bordô sobre rosa suave, com contraste calculado de 9,95:1. O nome das miniaturas passou a usar o próprio texto do botão com um prefixo para leitor de tela. A nova execução ficou sem esses achados.

## Riscos e pendências

LCP móvel, G5 humano e validação remota do diff permanecem pendentes. As medições de laboratório e os testes de teclado e leitor de tela são evidências específicas. Métricas de usuários reais, inclusive INP de campo, não foram coletadas.

O site continua sendo um protótipo comercial. Publicação, licença, ambiente de produção, direitos de imagem, domínio e confirmação de conteúdo institucional seguem com os responsáveis correspondentes. [Checklist de release](../RELEASE-1.0.0.md) · [TASK-005](../../tasks/TASK-005-auditoria-identidade-aceff.md)

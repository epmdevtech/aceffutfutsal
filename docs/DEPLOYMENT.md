# Desenvolvimento, QA e deploy

## Ambiente local

Use Node.js 22 e pnpm 10.33.0. Execute `pnpm install --frozen-lockfile` e `pnpm dev`. O endereço é `http://localhost:5219` ou `http://aceffutfutsal.localhost` com o Caddy local. Para conferir o build, use `pnpm build` e `pnpm preview`.

| Variável | Valor |
| --- | --- |
| `VITE_SITE_URL` | Origem pública usada nos metadados e no sitemap. O padrão é `https://aceffut.epmdevtech.com.br` |
| `VITE_WHATSAPP_NUMBER` | Número oficial internacional com apenas dígitos. Sem ele, a seção apresenta o link institucional do Instagram |

Variáveis `VITE_*` entram no build e são públicas. Defina-as antes do build ou em `.env.local`. Para testes do fluxo de matrícula, use um destino sintético com a interceptação da suíte Playwright.

## Docker

- Desenvolvimento com `docker compose up --build -d web`. Alterações em componentes e estilos de `src/` entram pelo Vite sem reconstruir a imagem. Depois de editar uma notícia Markdown, execute `docker compose exec web pnpm validate:content` para regenerar os dados.
- Prévia estática com `docker compose up --build preview`.
- E2E com `docker compose run --build --rm e2e`.

Use um serviço HTTP por vez, pois `web` e `preview` publicam a porta 5219. O E2E usa a mesma porta dentro do próprio contêiner.

Se a troca de branch remover e recriar `src/`, `scripts/` ou `public/`, execute `docker compose up -d --force-recreate web` para remontar esses diretórios. Para conferir a prévia, confirme que a home renderiza no navegador e que `/src/main.tsx` responde em desenvolvimento.

## Cloudflare

Os workflows CI e Quality validam código, build e navegador. Todo push em `main` dispara o **Deploy Cloudflare**: o workflow reexecuta CI e Quality e, somente se ambos passarem, publica no Worker com Wrangler. O `workflow_dispatch` continua disponível para republicar um commit já aprovado. Não há aprovação manual entre o CI e o deploy; para pausar a publicação, remova o secret `CLOUDFLARE_API_TOKEN` ou desative o workflow.

No Workers Builds conectado diretamente ao repositório, selecione a branch `main` e use `pnpm build` no comando de build e `pnpm exec wrangler deploy` no comando de deploy. O campo `packageManager` fixa pnpm 10.33.0 antes da instalação congelada. A versão padrão 9.10.0 não lê o `pnpm-workspace.yaml` atual, que usa `allowBuilds`. [Imagem de build do Cloudflare Workers](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/#pnpm-version-selection)

Configure no repositório o secret `CLOUDFLARE_API_TOKEN` (token de API com permissão para publicar Workers) e a variável `CLOUDFLARE_ACCOUNT_ID`. Opcionalmente defina as variáveis públicas de build `VITE_SITE_URL` e `VITE_WHATSAPP_NUMBER`. O ambiente `production` não precisa de revisor quando a publicação deve ser totalmente automática; adicione a proteção apenas se quiser aprovação manual antes do deploy. Cadastre o domínio canônico no Worker. Após a publicação, verifique as rotas listadas no sitemap, as tags Open Graph de uma notícia e as páginas condicionais de Equipe e Galeria. Em caso de regressão, selecione o deployment anterior já validado no painel Cloudflare.

As URLs canônicas não têm barra final nas páginas internas. A configuração `drop-trailing-slash` serve o `index.html` da pasta correspondente. [Documentação de roteamento do Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/#drop-trailing-slashes)

O build gera `dist/404.html` com links de recuperação e `noindex`. A opção `404-page` no Wrangler serve esse arquivo com HTTP 404 para rotas e artigos ausentes. Na verificação pós-deploy, confira também um caminho inexistente, além das páginas pré-renderizadas. [Roteamento estático e página 404 na Cloudflare](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)

## Demonstração local do mural

`pnpm build` gera `dist` para publicação e inclui apenas apoios confirmados e aprovados. `pnpm build:sponsor-demo` gera a demonstração identificada em `build/sponsor-demo`, com `noindex` e bloqueio de rastreamento. Sirva esse artefato com `pnpm preview:sponsor-demo` em `127.0.0.1:5219`. Execute uma prévia por vez na porta registrada. O Wrangler continua publicando apenas `dist`.

Para incluir uma marca no site, registre a confirmação do vínculo, a aprovação de publicação e o destino HTTPS validado, quando houver. Registre origem, variante, aprovação e dimensões da arte antes de colocar o arquivo em `public/images/sponsors/`. A marca aparece quando a arte autorizada está disponível. Arquivos públicos órfãos, com formato divergente ou com conteúdo ativo em SVG interrompem a validação.

Para a demonstração privada, coloque os arquivos em `build/sponsor-input/images/sponsors/` e um array em `build/sponsor-input/manifest.json`. Cada entrada informa o `id` do registro pendente, `src` como `/images/sponsors/<arquivo>`, `width`, `height`, `source` HTTPS, `variant` e, quando necessário, `visualWidth` em porcentagem. Use somente artes oficiais disponibilizadas para a revisão. A demonstração fica no diretório local ignorado pelo Git e recebe uma identificação de aprovação institucional quando há artes. [Inventário e autorização](audits/SPONSORS_VISUAL_REFACTOR.md)

### Galeria editorial

`pnpm build:gallery-demo` gera a prévia de revisão em `build/gallery-demo`, com `noindex` e bloqueio de rastreamento. `pnpm preview:gallery-demo` serve a prévia em `127.0.0.1:5219`. Faça a revisão no próprio host, com uma prévia por vez na porta registrada.

Ao confirmar autorização institucional, marque `publicationApproved` na foto em `src/data/gallery.ts`. O build público filtra os dados e os arquivos próprios da galeria, incluindo as miniaturas de 320 px. `sharedAssets` registra os arquivos já consumidos por outras superfícies e que continuam disponíveis nessas superfícies. `/galeria` e o CTA entram no build público se o acervo aprovado contiver mais fotos que a seleção da home. [Auditoria e curadoria](audits/GALLERY_EDITORIAL_REFACTOR.md)

### Prévia combinada

`pnpm build:prototype` gera `build/prototype` com a curadoria de fotos e as artes do manifesto local no mesmo site. `pnpm preview:prototype` serve essa saída em `http://127.0.0.1:5219`. A prévia recebe `noindex`, bloqueio de rastreamento e o aviso de demonstração no mural quando há marcas. [Auditoria de restauração](audits/PREMIUM_VISUAL_RESTORATION.md)

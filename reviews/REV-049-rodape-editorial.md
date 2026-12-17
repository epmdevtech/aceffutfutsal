# REV-049 — Rodapé editorial com geometria tática

| Campo | Registro |
| --- | --- |
| Data | 2026-12-16 |
| Alvo | [TASK-052](../tasks/TASK-052-rodape-editorial.md) · [SPEC-048](../specs/SPEC-048-rodape-editorial.md) |
| Tipo | Design, código e QA |
| Base | `f1316fe` em `develop` |
| Candidato | Build público local com `index-C0cJ_aW6.js` e `index-7TnA_4xz.css` |
| Aprovação | Aceite visual em 16/12/2026 e aceite final do G5 por Elessandro / EPMDEVTECH em 17/12/2026. |

## Implementação

O rodapé passa a organizar identidade, navegação e contato em três colunas no desktop, duas no tablet e uma no mobile. O CSS reaproveita os tokens da Hero e a faixa lateral do site. A geometria de quadra fica em SVG decorativo. A navegação reaproveita o catálogo e os endereços de localização. O retorno ao topo usa o botão existente e a grade reserva espaço para a passagem do botão durante a rolagem.

O G3 autorizou a entrada seletiva de identidade, navegação e contato e o efeito de linha no divisor elegível em desktop. Os alvos usam o controlador compartilhado, incluindo a conclusão por foco e fragmento e a apresentação imediata com movimento reduzido ou falha da API. A 404 entrega o rodapé imediato. [Decisão de escopo](../specs/SPEC-048-rodape-editorial.md#decisão-de-escopo-para-g3)

## Verificação local

| Critérios | Resultado |
| --- | --- |
| Rotas, links e conteúdo | Builds geraram oito URLs públicas e quinze de prévia, mais a 404 nos dois modos. O Playwright verificou a navegação do rodapé, os destinos de Matrículas e polos, `aria-current`, a elegibilidade de Transparência e acesso sem JavaScript. |
| Composição e botão | Capturas antes e depois em sete larguras. O reteste do botão confirmou ausência de colisão com texto visível durante a rolagem e ausência de overflow horizontal. |
| Acessibilidade | CTA operável por teclado a 200% de zoom. Foco visível, movimento reduzido, contraste do dourado de 7,85:1 e do texto secundário de 8,64:1. O Orca anunciou navegação, CTA e crédito. |
| Desempenho | Três amostras por viewport e build. O CLS máximo ficou em 0,012 nos dois builds. A fonte local Barlow Condensed 600 acrescentou uma requisição. [Medições](../docs/audits/footer-editorial/README.md#desempenho-local) |
| Verificações estáticas e unitárias | Lint, formatação, TypeScript, auditoria de design, dois builds e 63 testes unitários passaram. |
| Playwright | Rodapé público passou em 40 casos. Prévia passou em 74 casos, com 18 saltos previstos. O reteste da matriz integrada passou em 135 casos, com 39 saltos previstos. A primeira rodada integrada registrou uma falha de posicionamento na âncora de Notícias. As cinco repetições focais passaram no candidato e na base. [Comandos e resultados](../docs/audits/footer-editorial/g4/testes.txt) |

O [relatório visual](../docs/audits/footer-editorial/README.md) inclui capturas, métricas brutas, registro do Orca e verificação de zoom. A verificação usou a porta padrão do projeto 5219 em rede isolada porque a prévia existente da Aceffut já ocupa a porta no host.

**GO COM RESSALVAS para revisão G5.** As três matrizes do recorte concluíram com 249 execuções bem-sucedidas. A ocorrência intermitente da âncora de Notícias permanece no registro. A matriz completa do repositório e o aceite de release pertencem ao G6.

## Prévia no localhost

Em 16/12/2026, o contêiner local `aceffutfutsal-preview-1` ainda servia os assets do build anterior na porta 5219. O artefato público validado foi instalado em `/app/dist`, com cópia reversível do artefato anterior em `/app/dist-before-footer-20261216181902`. A verificação em Chromium acessou `http://localhost:5219/` com HTTP 200, acompanhou a entrada do rodapé até o estado visível, confirmou o CTA `/matriculas` e recebeu HTTP 404 para uma rota ausente. Nenhum erro de página foi registrado.

## Ajuste e aceite visual do escudo

Na revisão de 16/12/2026, Elessandro / EPMDEVTECH pediu o escudo circular da navbar no rodapé e deu o aceite visual condicionado ao ajuste. O rodapé passou a usar `aceff-crest-v2.webp`, o mesmo arquivo da navbar, cujos quatro cantos são transparentes. O build público e o Chromium em `http://localhost:5219` confirmaram o arquivo e o tamanho em 320, 390 e 1440 px. [320 px](../docs/audits/footer-editorial/g4/escudo-circular-320.png) · [390 px](../docs/audits/footer-editorial/g4/escudo-circular-390.png) · [1440 px](../docs/audits/footer-editorial/g4/escudo-circular-1440.png)

O teste Playwright da estrutura e do escudo do rodapé passou nos cinco projetos. ESLint, Prettier e o build público também passaram no ajuste.

## Parecer de código em 17/12/2026

O diff do rodapé foi revisado entre a base `f1316fe` e o commit `0d178da`. A regressão usou a `develop` em `bbbc923`, que inclui a linha do tempo de Notícias. O commit posterior preserva o código do Footer, do retorno ao topo, das rotas e do controlador Scroll Reveal.

- **Estrutura e navegação.** O landmark de rodapé e a navegação nomeada são compartilhados entre o SSG e o React. A rota ativa usa o catálogo comum, incluindo o estado de localização de Notícias em uma matéria. O CTA de matrículas usa o destino do catálogo e os links externos que abrem em nova aba incluem `noopener noreferrer`.
- **Movimento e recuperação.** O controlador usa um observador para o conteúdo e para os alvos elegíveis do rodapé. Foco e fragmento resolvem os alvos relacionados. A falha durante o registro limpa os estados já preparados. A 404 é excluída na montagem, e as linhas decorativas de quadra ficam fora do controlador.
- **Assets e layout.** O escudo reaproveita o arquivo da navbar. A geometria inline é inerte e o diff mantém os manifestos de dependências. A reserva lateral e as dimensões do botão de retorno ao topo têm cobertura em sete larguras.

O Chromium confirmou a disponibilidade do rodapé por foco, acesso a `/#site-footer` e falha simulada de `IntersectionObserver.observe` ao registrar um alvo do rodapé. A verificação HTTP confirmou o landmark e o CTA de matrículas nas oito rotas públicas e na 404.

| Reteste em `bbbc923` | Resultado |
| --- | --- |
| Lint, tipos, Prettier no recorte e auditoria estática de design | Passaram |
| Vitest | 69 testes passaram |
| Builds | Público com oito páginas e prévia com quinze, além da 404 nos dois modos |
| Playwright público, rodapé e cabeçalho adaptativo | 83 passaram nos cinco projetos. O menu móvel foi pulado nos dois projetos desktop |
| Playwright na prévia, rodapé, navegação e Transparência | 33 passaram em 390 e 1366 px. O menu móvel foi pulado no projeto desktop |
| Playwright na âncora `/noticias#aceffut-na-midia`, em 390 px | Cinco repetições passaram. A falha do G4 permanece registrada acima |

O primeiro arranque do Playwright excedeu o tempo limite quando o pnpm iniciou a verificação do lockfile. O reteste usou o executável local do Vite em uma configuração temporária do Playwright, com a mesma porta estrita 5219, os mesmos projetos e a mesma suíte, em rede isolada.

**Parecer técnico favorável ao G5.** Os 121 testes Playwright executados no reteste passaram.

## Aceite G5

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite final do G5 do rodapé editorial. O aceite cobre a implementação em `0d178da` e a verificação no candidato integrado `bbbc923`. A TASK-052 foi concluída e a SPEC-048 passou a `verified`.

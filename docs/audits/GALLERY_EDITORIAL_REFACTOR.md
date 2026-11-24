# Auditoria da galeria editorial da ACEFF

Linha de base `2c2aee5` na `develop`, 2026-11-24. [TASK-008](../../tasks/TASK-008-galeria-editorial.md)

## Redundância e consumidores

Na linha de base, a home montava `AthletesSection` antes de `GallerySection`. A primeira tinha quatro registros próprios, exibia arquivos WebP maiores e repetia informações genéricas. A segunda exibia 12 miniaturas quadradas com faixa de título, categoria e lupa. Os quatro registros da primeira seção correspondiam às mesmas fotografias da segunda, com descrições e IDs independentes.

| Fotografia repetida | Derivada na galeria |
| --- | --- |
| `atleta-destaque-1.webp` | `atleta-destaque-1-thumb.webp` |
| `atleta-conducao-bola.webp` | `atleta-conducao-bola-thumb.webp` |
| `comemoracao-gol.webp` | `comemoracao-gol-thumb.webp` |
| `formacao-time-quadra.webp` | `formacao-time-quadra-thumb.webp` |

- O cabeçalho, o rodapé e Competições apontam para `#galeria`. A seção Atletas não tem âncora própria nem rota dedicada. A galeria também não tem rota dedicada, registro no sitemap ou pré-renderização própria. [Rotas](../../src/app/routes.tsx) · [SSG](../../scripts/generate-pages.ts)
- `GallerySection` controla filtro, item ativo e navegação. `LightboxModal` já usa diálogo nativo, foco, Escape, setas e anúncio de título. `tests/e2e/home.spec.ts`, `tests/e2e/design.spec.ts` e `tests/unit/gallery.test.ts` são os consumidores de teste identificados.
- `scripts/process-images.py` reescreve `src/data/gallery.ts` com campos editoriais, categoria única e dimensões do original. Quatro registros divergem do arquivo WebP servido. Maior versão servida desses quatro: 1920 × 1920. O schema atual valida números positivos, sem confrontá-los com o arquivo.

## Inventário e curadoria

As 12 fotos fornecidas em `/home/elessandro/Imagens/aceffutsal` têm correspondência no inventário. O dHash de 256 bits encontrou distância de zero a três bits nos 12 pares original/derivada. Nenhum par entre as 12 fontes da galeria passou pelo limiar de triagem de 32 bits. A inspeção visual da folha de contato confirmou cenas distintas. O SHA-256 de `images/championships/campeao-equipe.webp` é idêntico ao de `images/hero/hero-champion.webp`; são dois caminhos para a mesma fotografia, usados fora das duas seções auditadas. Mantê-los nesta tarefa evita editar consumidores fora do escopo.

| Arquivo WebP | Dimensões servidas | Avaliação editorial inicial |
| --- | ---: | --- |
| `conquista-trofeu.webp` | 1170 × 780 | Principal candidata. Taça e gestos coletivos |
| `atleta-conducao-bola.webp` | 1920 × 1920 | Ação com bola, candidato a Jogos e Atletas |
| `volta-olimpica.webp` | 1170 × 780 | Movimento de equipe e celebração |
| `comemoracao-gol.webp` | 1920 × 1920 | Reação em quadra. Ajustar foco para os atletas |
| `formacao-time-quadra.webp` | 1080 × 1350 | Grupo em quadra. Validar recorte da base |
| `familia-aceffut.webp` | 1170 × 780 | Registro de comunidade e do grupo |
| `atleta-destaque-1.webp` | 1920 × 1920 | Retrato com troféu. Possível acervo completo |
| `atleta-destaque-2.webp` | 960 × 960 | Retrato individual. Possível acervo completo |
| `hero-champion.webp` | 1170 × 780 | Retrato com equipe. Já é destaque da home |
| `idealizadores.webp` | 1080 × 1363 | Registro institucional. Possível acervo completo |
| `treino-quadra.webp` | 1920 × 1920 | Equipe e orientação. Alternativa para formação |
| `treinador-orientacao.webp` | 1080 × 1350 | Orientação à equipe. Alternativa para formação |

As fotografias candidatas são do acervo local. As duas capturas do briefing orientam a composição e a hierarquia visual. O inventário disponível ainda carece de aprovações por foto, sobretudo para imagens com menores. Nomes, eventos e datas aguardam confirmação. Os originais foram preservados.

## Linha de base visual

O Chromium renderizou o build padrão local com a mesma altura de viewport de 900 px. As 16 capturas estão em `/tmp/aceff-task008-before/` como `atletas-{largura}.png` e `galeria-{largura}.png`. Ambas as áreas foram roladas, com as imagens decodificadas antes da captura.

| Largura | Atletas | Galeria | Altura da home |
| ---: | ---: | ---: | ---: |
| 320 | 1750,5 | 4179 | 17560 |
| 375 | 1750,5 | 4839 | 17632 |
| 390 | 1731 | 5019 | 17751 |
| 768 | 1039,5 | 2593 | 12880 |
| 1024 | 675 | 1673 | 9694 |
| 1366 | 675 | 1291 | 9110 |
| 1440 | 675 | 1291 | 9110 |
| 1920 | 675 | 1291 | 9110 |

Valores em pixels CSS. A medição registra a linha de base. O ganho depende de comparação no mesmo ambiente após a implementação.

## Implementação

A home passou a exibir uma única seção, “ACEFF em imagens”. O componente de atletas foi removido. O inventário passou a registrar categorias múltiplas, dimensões da mídia servida, ordem da seleção, ponto focal e aprovação. A ferramenta de imagens deriva os WebP e as miniaturas sem sobrescrever a curadoria.

A prévia mostra seis fotos da home e 12 na rota `/galeria`, com a mesma fonte, filtros e lightbox. A composição privilegia a imagem do troféu e alterna ação individual, equipe e comunidade. A revisão corrigiu recortes na condução de bola e na comemoração. As miniaturas usam variantes de 320 px e de 475 a 600 px, com `srcset`, `sizes`, dimensões explícitas e lazy loading. O lightbox carrega o WebP maior sob demanda e mantém a fotografia inteira.

Vite e SSG compartilham o filtro de autorização. O build público remove os arquivos exclusivos da galeria que estão pendentes. Os arquivos marcados como compartilhados continuam atendendo aos usos existentes em outras seções ou metadados. A rota completa inclui metadados e HTML estático e entra no sitemap público quando o inventário aprovado oferecer fotos além da seleção.

## Comparação do resultado

Capturas em `/tmp/aceff-task008-after/galeria-{largura}.png`, com as seis fotos da prévia em todas as larguras. A comparação mantém a altura de viewport de 900 px e carrega as imagens antes da captura.

| Largura | Duas seções antes | Galeria depois | Altura da home depois |
| ---: | ---: | ---: | ---: |
| 320 | 5929,5 | 1192 | 12823 |
| 375 | 6589,5 | 1267,75 | 12310 |
| 390 | 6750 | 1301,5 | 12302 |
| 768 | 3632,5 | 1914,5 | 11162 |
| 1024 | 2348 | 1025 | 8371 |
| 1366 | 1966 | 1178,59 | 8322 |
| 1440 | 1966 | 1178,59 | 8322 |
| 1920 | 1966 | 1178,59 | 8322 |

Valores em pixels CSS. A redução medida é de altura de página. LCP e CLS não foram medidos comparativamente.

## Validação técnica

- Lint, Prettier, TypeScript, auditoria estática de design e validação de conteúdo passaram. Os builds padrão, da galeria e dos apoiadores geraram HTML estático. O inventário e os arquivos de mídia passaram na validação.
- Vitest aprovou 48 testes, dos quais 16 verificam a galeria, suas regras e seu inventário.
- Playwright aprovou 86 testes em cada cenário público, Instagram e WhatsApp sintético. Os 29 casos ignorados em cada execução são exclusivos das duas prévias ou da matriz complementar.
- Na prévia editorial, três testes Playwright cobriram seis fotos únicas, o layout nas oito larguras, a presença do CTA, a troca de filtros, as teclas do lightbox, a proporção, o retorno de foco e a resposta pré-renderizada de `/galeria`.
- Os dois testes direcionados à demonstração dos apoiadores também passaram, incluindo os logotipos locais e a distribuição responsiva.

## Pendências

Elessandro / EPMDEVTECH aprovou G1, G2, G3 e o G5 da prévia em 2026-11-24. As 12 fotos aguardam confirmação de autorização de uso pela ACEFF. O build público conserva a âncora e o estado vazio. O CTA e a rota completa estão disponíveis na prévia local. [REV-007](../../reviews/REV-007-galeria-editorial.md)

# Revisão de design · Aceffut 60–30–10

**G1, G2 e G3 aprovados em 13/12/2026 por Elessandro / EPMDEVTECH.** A proposta foi aplicada no [candidato de G5](../implementation-review/README.md).

| Artefato | Estado |
|---|---|
| [DISC-039](../../../../specs/DISC-039-evolucao-cromatica-aceffut.md) | G1 aprovado |
| [DESIGN-039](../../../../specs/DESIGN-039-evolucao-cromatica-aceffut.md) | G2 aprovado |
| [SPEC-043](../../../../specs/SPEC-043-evolucao-cromatica-aceffut.md) | G3 aprovado e implementação local em revisão |
| [Decisões técnicas](decisoes-e-validacao.md) | Tokens, contrastes, sete lacunas, ondas e validação |
| [Prévia no container](http://127.0.0.2:5219/__revisao/) | Comparativos e páginas interativas locais |

## Comparação AS-IS e TO-BE

A revisão 439dfc9 permanece no HEAD de develop. Sem diferença em src, public, scripts, dependências ou configuração de build. A auditoria anterior continua como referência. A prévia aplica uma única folha descartável a uma cópia do build público, em branch isolada de um clone em /tmp. Usa os mesmos dados e imagens. Foram adicionadas somente dez combinações de rota e viewport do TO-BE. O índice web abre tanto as capturas de primeira dobra e de página inteira quanto as páginas interativas.

| Evidência | AS-IS | TO-BE |
|---|---|---|
| Formação mobile 390 · primeira dobra | [Método sobre vinho](../evidence/screenshots/formacao-390-inicio.png) | [Abertura bordô e tópicos em branco](screenshots/formacao-390-inicio.png) |
| Formação mobile 390 · página | [Método e categoria](../evidence/screenshots/formacao-390-pagina.png) | [Corpo branco e categoria ativa vinho](screenshots/formacao-390-pagina.png) |
| Formação desktop 1440 · página | [Composição original](../evidence/screenshots/formacao-1440-pagina.png) | [Faixa bordô e corpo de método em duas regiões](screenshots/formacao-1440-pagina.png) |
| Home tablet 768 · primeira dobra | [CTA creme termina em y=1015](../evidence/screenshots/home-768-inicio.png) | [CTA dourado termina em y=958](screenshots/home-768-inicio.png) |

A altura do CTA continuou em 56 px a 768. A posição mudou pela limitação de altura da foto entre 768 e 1023 px. Preservamos o enquadramento de origem e inspecionamos os sujeitos principais na captura de 768 px. A variante recebeu aceite visual de G2. A descoberta do CTA por famílias permanece uma hipótese.

## Medição

O CSV bruto mantém todas as famílias cromáticas e registra a parcela de mídia. Para normalizar, em cada rota, viewport e recorte, usar denominador D = branco + vermelho + dourado nas amostras da interface. Dividir cada uma das três famílias por D e multiplicar por 100. Reportar neutros e outras cores em colunas brutas ao lado. Se D for zero, o resultado normalizado é N/D. Calcular a média após normalizar cada viewport e dar o mesmo peso aos cinco tamanhos. Comparar cenas no mesmo estado, com as tolerâncias do HSV e a máscara de mídia do baseline. [Metodologia da auditoria](../04-color-distribution.md) · [CSV bruto](measurements/distribuicao.csv) · [CSV normalizado](measurements/normalizacao.csv)

| Rota e versão | Branco / vermelho / ouro brutos | Neutros / outras brutos | Branco / vermelho / ouro normalizados |
|---|---|---|---|
| Formação AS-IS | 25,58 / 69,65 / 0,40% | 2,78 / 1,59% | 26,66 / 72,92 / 0,42% |
| Formação TO-BE | 53,49 / 41,80 / 0,26% | 3,12 / 1,32% | 55,87 / 43,85 / 0,28% |
| Home AS-IS | 66,75 / 30,18 / 0,13% | 1,83 / 1,11% | 68,70 / 31,16 / 0,14% |
| Home TO-BE | 65,54 / 30,18 / 1,23% | 1,94 / 1,10% | 67,52 / 31,20 / 1,28% |

Cada versão usa a página inteira e a amostra de cinco tamanhos. O ouro segue abaixo da referência 10 e sua área cai em Formação quando os números dos tópicos passam para bordô. A leitura de área não mede saliência percebida. A direção dá ao ouro uma função em superfícies específicas e o resultado visual será julgado junto com hierarquia, contraste e execução das tarefas.

## Evidências da prévia

- Chromium renderizou Home e Formação nos cinco viewports sem overflow horizontal. Axe-core 4.12.1 apresentou zero violações e deixou a seta decorativa do Hero inconclusiva. O texto e a seta têm a mesma cor grafite sobre a superfície opaca. Formação não teve inconclusivos. [DOM e axe](measurements/dom.json)
- O ensaio conferiu /matriculas no CTA, os estados normal, hover, active e foco e seis destinos de consulta, um por categoria. Nas abas, a seta muda o foco e Enter confirma a seleção. [Interações registradas](measurements/interactions.json)
- O container fica em 127.0.0.2:5219. O endereço 127.0.0.1:5219 já atendia a prévia de acervo. O servidor aplica noindex e monta o build de revisão em modo somente leitura. É uma prévia local.

## Reprodução

O ensaio de design segue o fluxo de spike. A pergunta é se o corpo claro e o CTA localizado ficam legíveis usando a estrutura existente. A hipótese é que o recorte seja demonstrável apenas com overrides e o mesmo conteúdo. Timebox de uma sessão de até duas horas. Sucesso do spike é evidenciar Formação e Home nas cinco larguras e documentar os pontos para revisão. Os arquivos da simulação ficam junto às evidências, fora dos pontos de entrada do projeto. O resultado indica avançar a proposta para avaliação humana. [Fluxo de spike](../../../../workflows/spike.md)

1. Gerar o build público em cópia isolada de 439dfc9 com node --import tsx scripts/validate-content.ts, vite build e node --import tsx scripts/generate-pages.ts. Nesta sessão foi reutilizado o dist isolado da auditoria, copiado para /tmp/aceff-603010-spike/dist.
2. Executar python3 preview-build.py com o caminho da cópia do dist. Usar serve.cjs como entrypoint Node com o dist montado em /preview. Na máquina de revisão foi reutilizada a imagem Aceffut já disponível, com publicação 127.0.0.2:5219:5219. O aplicativo da imagem fica fora do caminho servido.
3. Executar node capture.cjs com o caminho local de axe.min.js e python3 compare.py. A medição reutiliza measure.py da auditoria em diretório temporário.
4. Executar python3 review-index.py com o caminho do dist e node verify.cjs. O índice está em /__revisao/.

## Handoff · 13/12/2026 · DISC-039

- **Estado** · G1, G2 e G3 aprovados. Candidato local em revisão para G5.
- **Feito** · Baseline reconfirmado, comparação capturada, sete lacunas mapeadas e prévia local em container.
- **Pendências** · Aceite G5, validação assistiva e pesquisa de uso permanecem no plano.
- **Riscos** · Queda de contraste se o ouro for usado sobre claro. Recorte da foto em larguras intermediárias. Efeito de percepção em famílias ainda não medido.
- **Próxima ação** · Revisar a aceitação do build na REV-044. Antes de qualquer push autorizado, preparar commits semânticos do escopo aprovado.
- **Arquivos da sessão** · DISC-039, DESIGN-039, SPEC-043 e esta pasta de revisão.

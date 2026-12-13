# SPEC-043 — Evolução cromática incremental da Aceffut

```yaml
id: SPEC-043
title: Evolução cromática incremental da Aceffut
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-13
created: 2026-12-13
updated: 2026-12-13
discovery: DISC-039
design: DESIGN-039
adrs: [ADR-0002]
supersedes: null
tasks: [TASK-046, TASK-047]
```

## Objetivo e escopo

Melhorar a distinção entre metodologia e seleção de categorias em Formação, manter a primeira dobra da Home funcional e delimitar o dourado na paleta digital. Esta SPEC aplica a variante aprovada no [DESIGN-039](DESIGN-039-evolucao-cromatica-aceffut.md), dentro do recorte do [DISC-039](DISC-039-evolucao-cromatica-aceffut.md). Manter stack, configuração de publicação, catálogo, rotas, dados, textos e canais. Filtros, mudanças tipográficas, novos destaques de conquistas e alterações estruturais da Home ficam fora desta implementação.

## Requisitos

| ID | Requisito |
|---|---|
| RF-01 | Formação apresenta abertura #790E20, subtítulo #D0AE5F e corpo da metodologia branco. A categoria ativa mantém painel #420609, marcador preenchido e indicação semântica da seleção. Preservar cinco tópicos, seis abas e foto autorizada. Retirar o número redundante sobre a foto, mantendo categoria e idade em texto sólido. |
| RF-02 | “Informações sobre matrículas” mantém o destino /matriculas. No Hero, usar texto #252122 e fundo #D0AE5F em repouso, #F2EFEC em hover e #C6A04A enquanto pressionado. O anel branco mantém 3 px de espessura e 3 px de afastamento do botão contra o painel bordô. O CTA do Header permanece bordô sobre branco. |
| RF-03 | Preservar navegação, categorias por idade, contatos, imagens, filtros, lightbox, menu e recuperação dos erros, incluindo 404. |
| RNF-01 | Atender WCAG 2.2 AA, critérios do projeto e testes manuais previstos. |
| RNF-02 | Usar CSS-first e manter semântica de --accent no tema claro e inverso. Compartilhar o RGB #514744 e adotar aliases específicos somente para o CTA aprovado. |
| RNF-03 | Preservar zero overflow nos cinco tamanhos, verificar reflow a 320 px, sem degradês decorativos, novas fontes ou dependências. |
| RNF-04 | Reproduzir diagnóstico cromático com dados brutos e normalizados. Manter o mesmo acervo, estado e navegador entre versões. |

## Critérios verificáveis

| ID | Aceite | Verificação |
|---|---|---|
| CA-01 | Sitemap mantém /, /sobre, /formacao, /galeria, /apoiadores, /matriculas, /noticias e /noticias/metodologia-iniciacao-ao-rendimento. Fallback e artigo inexistente continuam acessíveis. | Comparar sitemap e contratos de rota, inclusive HTML sem JS e 404 no preview real. |
| CA-02 | Formação mantém H1/H2, cinco tópicos, foto, link de etapas e as seis abas. O número sobre a foto é retirado e cada nome e idade aparecem em texto sólido. O vermelho da interface de página inteira diminui em cada viewport com a mesma categoria. O painel ativo retém o fundo bordô. | Comparar capturas, pixels, ordem de leitura, estilos computados e seis seleções. Testar clique, seta para mover o foco, Enter para ativar, aria-selected e consulta com a categoria correta. |
| CA-03 | O CTA do Hero tem destino /matriculas e usa os quatro estados de RF-02. O limite da altura da foto se aplica de 768 a 1023 px. A 768 × 1024, o CTA termina até y=1000. Header e foto preservam seus elementos reconhecíveis. | Medir caixa, destino e estilos computados. Usar teclado, ponteiro e toque. Comparar o enquadramento nos cinco tamanhos e também em 767, 1023 e 1024 px. |
| CA-04 | Tokens atuais preservam seus consumidores. Reuso do neutro produz valores computados idênticos em Sobre, Equipe elegível e Localização. | Inventariar referências de --accent, testar .theme-dark e comparar elementos computados antes e depois. |
| CA-05 | Zero overflow nos 50 cenários de auditoria e reflow a 320 px nas duas rotas alteradas. Axe preserva o baseline sem violações. Menu e lightbox devolvem foco e as jornadas continuam operáveis por teclado. | Playwright, axe e inspeção manual por estado, incluindo 200/400% de zoom, foco sem obstrução e leitor de tela. Registrar resultados e julgar os inconclusivos. |
| CA-06 | Alterações visuais limitadas ao design aprovado e cores de marca, fotografias e fontes idênticas aos arquivos de baseline. | Hashes/diff de assets, revisão comparativa e build, typecheck, lint, testes e audit:design. |

Sem alteração de contratos externos ou regra de publicação. Permanecem os estados de busca vazia, mídia indisponível, cópia manual e rejeição de rota. Validar o caminho com e sem integração externa nos ambientes autorizados.

## Dependências, riscos e decisões

G1 e G2 aprovados em 13/12/2026. A decisão de G3 incorpora a extensão localizada do dourado ao CTA do Hero e ao subtítulo de Formação, conforme DESIGN-039. O uso é funcional e delimitado, em continuidade à restrição de amarelo decorativo da SPEC-002. Revisar o contraste em fundo vinho, os consumidores de --accent e o recorte da foto no tablet. A [matriz de validação e backlog](../docs/audits/audit-60-30-10/design-review/decisoes-e-validacao.md) vincula as sete lacunas de origem e explicita as duas adiadas.

**Aprovação G3** · Elessandro / EPMDEVTECH aprovou a SPEC em 13/12/2026 e solicitou a continuidade. Execução em [TASK-046](../tasks/TASK-046-evolucao-cromatica-aceffut.md) e validação em [TASK-047](../tasks/TASK-047-validacao-evolucao-cromatica.md).

**Aceite G5** · Elessandro / EPMDEVTECH aprovou o candidato local e o parecer independente em 13/12/2026. [REV-044](../reviews/REV-044-evolucao-cromatica-aceffut.md#parecer-g5)

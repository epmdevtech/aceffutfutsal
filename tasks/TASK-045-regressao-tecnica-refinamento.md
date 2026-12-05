# TASK-045 — SEO, acessibilidade e performance

```yaml
id: TASK-045
owner: EPMDEVTECH
created: 2026-12-05
status: done
spec: SPEC-042
profile: default
```

T11 do refinamento UX v2. A proposta de correção está na [SPEC-042](../specs/SPEC-042-regressao-tecnica-refinamento.md). A [REV-043](../reviews/REV-043-regressao-tecnica-refinamento.md) registra a validação direcionada e a ocorrência reproduzível.

## Defeito confirmado

- Ambiente. Build local do checkout `5dd1116`, modos público e `prototype`. O build público de `a27de4d`, anterior ao refinamento, reproduz o mesmo problema.
- Reprodução. Gerar os builds, ler `/sobre` com JavaScript desativado e contar `head meta[name="description"]`. O HTML traz a descrição genérica da Home e a descrição de Sobre. Repetir a leitura em `404.html` e observar a descrição genérica residual.
- Impacto. O HTML inicial oferece duas descrições ao rastreador nas rotas válidas. A primeira é a genérica da Home. O React deduplica as tags depois da execução do cliente, o que explica a aprovação do teste de navegação SPA.
- Causa. O `<meta>` de `index.html` tem atributos quebrados em linhas. O gerador procura a sequência literal `<meta name="description"` e entra no caminho de inclusão. A remoção da mesma tag na 404 tem a mesma premissa de espaçamento.

## Implementação e verificação

G3 aprovado por Elessandro / EPMDEVTECH em 2026-12-05.

1. Usar o mesmo reconhecimento de tag ao atualizar a description das rotas e removê-la da 404, incluindo o template multilinha.
2. Ampliar a cobertura de prerender em `tests/e2e/prerender.spec.ts` com contagem e valor antes da execução do React. Verificar os dois modos e as diretivas da 404.
3. Regenerar os builds, repetir a inspeção estática e os testes dirigidos e anexar o resultado à revisão.

## Handoff — 2026-12-05 — TASK-045

```yaml
task: TASK-045
spec: SPEC-042
from: engenharia e QA
to: Elessandro / EPMDEVTECH
state: concluída
```

- Feito. Auditoria direcionada, reprodução no build anterior ao refinamento e correção da meta description no HTML estático. O novo teste falhou antes da correção e passou nos dois builds após o ajuste em `d426a3f`. [REV-043](../reviews/REV-043-regressao-tecnica-refinamento.md)
- Aceite. Elessandro / EPMDEVTECH aprovou o G5 em 2026-12-05 para `d426a3f` e as evidências da [REV-043](../reviews/REV-043-regressao-tecnica-refinamento.md#parecer-g5).
- Decisão. Comparar o checkout com `a27de4d` para datar o defeito e medir a Home antes do refinamento.
- Riscos. O React pode mascarar a duplicação de metadados em testes que começam após a inicialização do cliente. O LCP móvel público aumentou na comparação local, com todas as amostras abaixo de 2,5 s. [Medições](../reviews/REV-043-regressao-tecnica-refinamento.md#desempenho-em-laboratório)
- Próximo passo. Aguardar a solicitação da T12.
- Arquivos tocados. Gerador, testes de prerender, SPEC-042, TASK-045, REV-043, `PROJECT.md`, `knowledge/stack.md` e `PROGRESSO.md` local.

# TASK-021 — Restringir perfis demonstrativos à prévia

```yaml
id: TASK-021
status: done
spec: SPEC-018
owner: EPMDEVTECH
profile: default
created: 2026-12-02
```

G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH em 2026-12-02. Reutilizar o modo `prototype`, o catálogo atual, o carrossel e as condições atuais de navegação.

Aplicar a seleção de equipe em `src/data/team.ts`, `vite.config.ts` e `scripts/generate-pages.ts`. Em seguida, verificar HTML, bundle e retratos dos dois builds, testar a navegação pública e o carrossel de prévia e registrar o resultado da revisão.

| Critérios | Verificação |
| --- | --- |
| CA-EQ-01, CA-EQ-04 | Build padrão, inspeção do HTML e bundle, acesso aos assets e Playwright para Home e navegação |
| CA-EQ-02 | Build e Playwright no modo prototype, conferência do aviso, retratos, foco e teclado |
| CA-EQ-03 | Playwright no build padrão |

## Evidências

Ver [REV-019](../reviews/REV-019-publicacao-equipe.md) para comandos e resultados do QA. As evidências visuais e relatórios transitórios ficam em `.sdd/evidencias/equipe/`.

## Handoff — 2026-12-02 — TASK-021

```yaml
task: TASK-021
spec: SPEC-018
from: implementação
to: revisão independente
state: parcial
```

### Feito

- Vite e SSG usam a mesma seleção de equipe. O build público omite a demonstração e a prévia combinada a mantém com aviso.
- QA dos dois builds concluído. Os resultados de Playwright, Docker, inspeção de arquivos e comparação visual estão na [REV-019](../reviews/REV-019-publicacao-equipe.md).

### Pendente

- Revisão humana independente de design e código no G5.
- Cadastro de equipe oficial quando a Aceffut autorizar os perfis e retratos. A publicação externa segue o fluxo G6.

### Decisões tomadas

| Decisão | Registro |
| --- | --- |
| Restringir a demonstração ao modo existente `prototype` e priorizar perfis oficiais | [SPEC-018](../specs/SPEC-018-publicacao-equipe.md) |

### Riscos e decisões abertas

- O cadastro oficial futuro depende da confirmação da procedência e da autorização editorial dos retratos.

### Próximo passo

Registrar o parecer de design e código na REV-019.

### Arquivos tocados

- Catálogo e componente de equipe, Home, Header e Footer, Vite, geração estática, teste Playwright e documentos vinculados à TASK-021.

### Contexto para retomar

- Use `pnpm build` para o pacote público e `pnpm build:prototype` para a prévia. Os dois modos usam a porta estrita 5219, um de cada vez.
- A implementação chegou ao G5 com os quatro critérios da SPEC-018 verificados localmente.

## Encerramento de 2026-12-03

Aceite da seleção de Equipe nos dois modos. Perfis e retratos demonstrativos ficam na prévia combinada. [Parecer G5](../reviews/REV-019-publicacao-equipe.md#aceite-de-2026-12-03).

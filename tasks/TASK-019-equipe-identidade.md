# TASK-019 — Equipe Aceffut e padronização institucional

```yaml
id: TASK-019
status: done
spec: SPEC-016
owner: EPMDEVTECH
profile: default
created: 2026-11-25
```

- [x] Registrar escopo e aprovação G1, G2 e G3 pelo brief.
- [x] Verificar históricos, procedência dos retratos e grafias públicas.
- [x] Implementar e validar a entrega direcionada.
- [x] Registrar o aceite humano G5 na REV-018.

## Evidências

[Desktop 1440 px](/tmp/aceff-task019/equipe-1440.png) · [Desktop 1024 px](/tmp/aceff-task019/equipe-1024.png) · [Tablet 768 px](/tmp/aceff-task019/equipe-768.png) · [Celular 390 px](/tmp/aceff-task019/equipe-390.png) · [Celular 320 px](/tmp/aceff-task019/equipe-320.png) · [Medições](/tmp/aceff-task019/qa.json)

[Pesquisa e procedência das imagens](../docs/EQUIPE-ACEFFUT.md) · [QA](../reviews/REV-018-equipe-identidade.md)

## Handoff — 2026-11-25 — TASK-019

```yaml
task: TASK-019
spec: SPEC-016
from: Codex
to: Elessandro / EPMDEVTECH
state: concluída
```

### Feito

- Carrossel e links Equipe na prévia comercial, com aviso demonstrativo.
- Padronização do nome em conteúdo visível, acessibilidade, SSG, Open Graph e dados estruturados.
- Capturas de cinco resoluções e verificações na REV-018.

### Pendente

- Cadastro confirmado dos integrantes oficiais e autorização dos retratos. Para cada profissional, obter nome, função, bio, foto e procedência, formação, especializações, registro CREF quando aplicável, experiência, categorias e polo.

### Decisões e riscos

- Retratos gerados individualmente e associados a perfis fictícios. O catálogo oficial está vazio. Os demonstrativos e seus ativos só aparecem em `prototype`.
- URLs, identificadores técnicos, arte do escudo e registros históricos de specs permanecem com seus valores de origem.

### Próximo passo

Preencher o catálogo oficial quando a instituição fornecer os dados e fotos autorizadas.

### Arquivos tocados

- `src/data/team.ts`, `src/assets/team-demo/`, `src/features/home/TeamSection.tsx`, `src/features/home/team.css`, home e links no cabeçalho e rodapé.
- `index.html`, `vite.config.ts`, `scripts/generate-pages.ts`, textos e alternativas institucionais, Markdown de notícias, documentação ativa e expectativas dos testes correspondentes.
- DISC-016, DESIGN-016, SPEC-016, TASK-019, REV-018 e [procedência dos retratos](../docs/EQUIPE-ACEFFUT.md).

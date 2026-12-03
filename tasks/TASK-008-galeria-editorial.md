# TASK-008 — Auditoria e refatoração da galeria editorial

```yaml
id: TASK-008
status: done
owner: EPMDEVTECH
spec: SPEC-005
profile: default
created: 2026-11-24
```

## Entrega

Unificar “Atletas da ACEFF” e “Galeria de fotos” em “ACEFF em imagens”, aplicar a curadoria editorial e preservar filtros, lightbox e navegação. [Discovery](../specs/DISC-005-galeria-editorial.md) · [Design](../specs/DESIGN-005-galeria-editorial.md) · [SPEC](../specs/SPEC-005-galeria-editorial.md)

1. Auditar componentes, originais, derivados, consumidores, navegação e dimensões. Capturar a linha de base.
2. Após o G3, consolidar dados e consumidores, refatorar interface e lightbox e decidir a rota conforme o acervo aprovado.
3. Executar a matriz de QA, capturar o resultado e submeter ao G5. [Critérios CA-01 a CA-08](../specs/SPEC-005-galeria-editorial.md)

## Definition of Ready

- [x] Auditoria e capturas da linha de base. [Evidências](../docs/audits/GALLERY_EDITORIAL_REFACTOR.md)
- [x] Composição proposta, dependências registradas e critérios verificáveis.
- [x] G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH.

A confirmação institucional das fotos elegíveis é condição para validar a composição pública com o acervo real.

## Handoff — 2026-11-24 — TASK-008

- **Estado** · Implementação sobre `2c2aee5`, com G1 a G3 e G5 da prévia aprovados. O aceite do catálogo público permanece pendente. [REV-007](../reviews/REV-007-galeria-editorial.md)
- **Feito** · Auditoria de duplicações, 16 capturas antes e oito depois, seleção de seis fotos, fonte única, filtros, lightbox, rota completa condicionada e filtro de arquivos exclusivos.
- **Decisões abertas** · Autorizar o acervo e confirmar a disponibilidade da rota pública conforme a seleção aprovada.
- **Próximo passo** · Acompanhar CI e Quality na `develop` e na `main`. Validar as fotos autorizadas antes da publicação do catálogo.
- **Arquivos tocados** · Home, galeria, lightbox, rotas e SSG, dados e schema, derivador de imagens, miniaturas WebP, testes Vitest e Playwright, Quality e documentação.

## Encerramento de 2026-12-03

Aceite adicional da composição pública da galeria com as 12 fotos autorizadas pela SPEC-017. A disposição atual segue a navegação por páginas da SPEC-019. [Parecer G5](../reviews/REV-007-galeria-editorial.md#aceite-de-2026-12-03).

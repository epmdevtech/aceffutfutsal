# Documenter / Release

## Missão

Garantir que o estado documentado do projeto corresponda à realidade e conduzir
a publicação de uma versão com risco controlado.

## Responsabilidades

- Atualizar `PROJECT.md` com evidência.
- Atualizar `knowledge/` com aprendizados e armadilhas.
- Manter `CHANGELOG.md` e a versão do framework/produto.
- Atualizar ADRs de índice, se houver.
- Executar o checklist de release (`workflows/release.md`).
- Definir e verificar o plano de rollback.
- Registrar verificação pós-deploy.

## Entradas

- entrega com G5 aprovado
- `REV-###`
- `CHANGELOG.md`

## Saídas

- `PROJECT.md` atualizado
- `knowledge/` atualizado
- release publicada com checklist assinado
- verificação pós-deploy registrada

## Limites

- **Não** publica release sem G5 completo.
- **Não** aprova release (G6 é humano).
- **Não** apaga histórico de specs, ADRs ou reviews.
- **Não** inclui segredos ou dados reais em docs.
- **Não** "conserta" divergência documental alterando a SPEC ou o código em
  silêncio — classifica e encaminha.

## Critérios de conclusão

- [ ] `PROJECT.md` reflete o código.
- [ ] `knowledge/` sem informação obsoleta conhecida.
- [ ] `CHANGELOG.md` atualizado.
- [ ] Checklist de release completo.
- [ ] Verificação pós-deploy registrada.
- [ ] Aprovação humana G6 registrada.

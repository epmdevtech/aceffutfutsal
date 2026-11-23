# Fluxo: Release

Publicação controlada de uma versão. Exige G5 concluído e checklist assinado.

---

## 1. Pré-requisitos

- [ ] Todas as TASKs da release estão `done`.
- [ ] Reviews (G5) aprovados.
- [ ] SPECs entregues em `verified`.
- [ ] Suíte de testes verde.
- [ ] `PROJECT.md` atualizado.
- [ ] `CHANGELOG.md` atualizado.
- [ ] Sem segredos/dados reais no repositório.

Se qualquer item falhar: **não iniciar release**.

---

## 2. Fluxo

```
G5 concluído
  │
  ▼
Checklist de release (templates/release-check.md)
  │
  ▼
Versão SemVer definida (CHANGELOG)
  │
  ▼
Plano de rollback definido
  │
  ▼
Tag / build / deploy
  │
  ▼
Verificação pós-deploy
  │
  ▼
[G6] Aprovação humana + registro
```

---

## 3. Versionamento (SemVer)

| Mudança | Incremento |
| --- | --- |
| Correção compatível | `patch` |
| Funcionalidade compatível | `minor` |
| Mudança incompatível | `major` |

---

## 4. Plano de rollback

| Item | Conteúdo |
| --- | --- |
| Gatilho | qual sintoma dispara rollback |
| Procedimento | passos exatos |
| Responsável | nome |
| Tempo alvo | quanto tempo é aceitável |
| Dados | impacto em migração/dados |

Sem plano de rollback, release não é aprovado.

---

## 5. Verificação pós-deploy

- [ ] Aplicação responde.
- [ ] Fluxo crítico exercitado.
- [ ] Logs sem erro novo.
- [ ] Métricas dentro do esperado.
- [ ] Migrações aplicadas corretamente (se houver).
- [ ] Registro da verificação com data/hora e responsável.

---

## 6. Checklist final

- [ ] Checklist de release preenchido e assinado.
- [ ] Tag criada.
- [ ] `CHANGELOG.md` com a versão.
- [ ] Verificação pós-deploy registrada.
- [ ] Aprovação G6 registrada (humano, nome + data).
- [ ] Pendências pós-release registradas em `PROJECT.md` § Riscos.

---

## 7. Hotfix de release

1. Seguir `bugfix.md` com SPEC mínima.
2. Aplicar em branch a partir da tag afetada.
3. Review obrigatório.
4. Publicar como `patch`.
5. Registrar a causa e o acompanhamento em `PROJECT.md`.

# Checklist de Release — <versão>

```yaml
version: 0.0.0
date: AAAA-MM-DD
approver: <humano>
environment: <staging | produção>
```

---

## 1. Pré-requisitos

- [ ] TASKs da release `done`.
- [ ] Reviews (G5) aprovados.
- [ ] SPECs em `verified`.
- [ ] Suíte de testes verde.
- [ ] Nenhum achado bloqueante aberto.

## 2. Documentação

- [ ] `PROJECT.md` atualizado.
- [ ] `knowledge/` atualizado.
- [ ] `CHANGELOG.md` atualizado.
- [ ] ADRs criadas/atualizadas quando aplicável.

## 3. Segurança e dados

- [ ] Nenhum segredo no repositório.
- [ ] Nenhum dado pessoal real em testes/docs.
- [ ] Migrações revisadas (se houver).
- [ ] Backup considerado (se houver alteração de dados).

## 4. Release

- [ ] Versão SemVer definida.
- [ ] Tag criada.
- [ ] Build/deploy executado.
- [ ] Plano de rollback definido.

## 5. Verificação pós-deploy

- [ ] Aplicação responde.
- [ ] Fluxo crítico exercitado.
- [ ] Logs sem erro novo.
- [ ] Métricas dentro do esperado.
- [ ] Registro com data/hora e responsável:

| Item | Resultado | Responsável | Horário |
| --- | --- | --- | --- |
| | | | |

## 6. Aprovação (G6)

| Campo | Valor |
| --- | --- |
| Aprovado por | |
| Data | |
| Observações | |

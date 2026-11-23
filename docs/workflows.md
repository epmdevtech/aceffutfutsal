# Fluxos Oficiais

Os fluxos descrevem a ordem das etapas, os artefatos produzidos e os gates
envolvidos. Arquivos de fluxo executáveis ficam em [`workflows/`](../workflows/).

---

## 1. Visão geral

| Fluxo | Arquivo | Quando usar |
| --- | --- | --- |
| Feature | [`workflows/feature.md`](../workflows/feature.md) | nova funcionalidade ou mudança de comportamento |
| Bugfix | [`workflows/bugfix.md`](../workflows/bugfix.md) | correção de defeito |
| Spike | [`workflows/spike.md`](../workflows/spike.md) | investigação técnica com prazo |
| Release | [`workflows/release.md`](../workflows/release.md) | publicação planejada |

---

## 2. Feature (resumo)

```
Ideia → G0 → Discovery → G1 → Design → G2 → SPEC → G3 → TASK → Impl. → G4 → Review → G5 → Docs → G6 → Release
```

Detalhes e checklist em [`workflows/feature.md`](../workflows/feature.md).

---

## 3. Bugfix (resumo)

```
Defeito → classificação → SPEC de correção (se mudar comportamento) → TASK
       → correção + teste de regressão → G4 → G5
```

Regras:

- Bug que **não muda comportamento esperado** pode usar SPEC simplificada,
  anexada à TASK, desde que registre: sintoma, causa raiz, correção, teste de regressão.
- Bug que **muda comportamento** é feature de correção: exige SPEC normal.

---

## 4. Spike (resumo)

```
Pergunta → timebox → investigação → relatório → decisão (ADR ou descarte)
```

Regras:

- Spike **não** gera código de produção.
- O tempo máximo **DEVE** ser declarado na TASK.
- Resultado vira `docs/` ou ADR; nunca vira código direto.

---

## 5. Release (resumo)

```
G5 aprovado → checklist de release → atualização de CHANGELOG/versão → tag → deploy → verificação
```

Regras:

- Release exige reviews aprovados e `PROJECT.md` atualizado.
- Hotfix pós-release segue `bugfix` + um novo patch de release.

---

## 6. Gates por fluxo

| Fluxo | G1 | G2 | G3 | G4 | G5 | G6 |
| --- | --- | --- | --- | --- | --- | --- |
| Feature com interface | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Feature sem interface | — | — | ✅ | ✅ | ✅ | ✅ |
| Bugfix sem mudança de comportamento | — | — | simplificado | ✅ | ✅ | — |
| Bugfix com mudança | — | se interface | ✅ | ✅ | ✅ | ✅ |
| Spike | — | — | não aplicável | — | — | — |
| Release | — | — | — | — | pré-requisito | ✅ |

Perfil `lean` reduz G1/G2 a opcionais quando não há interface; G3 e G5 continuam
obrigatórios.

---

## 7. Definição de "pronto" por fluxo

| Fluxo | Pronto quando |
| --- | --- |
| Feature | SPEC `verified`, reviews aprovados, docs atualizados |
| Bugfix | teste de regressão passa, causa raiz documentada |
| Spike | relatório entregue e decisão registrada |
| Release | checklist completo + verificação pós-deploy |

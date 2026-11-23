# Fluxo: Bugfix

Correção de defeito com registro de causa raiz e teste de regressão.

---

## 1. Classificação primeiro

| Tipo | Exige SPEC? | Exige teste de regressão? |
| --- | --- | --- |
| Defeito que **não** altera comportamento esperado | SPEC simplificada na TASK | sim |
| Defeito que **altera** comportamento esperado | SPEC normal (G3) | sim |
| Defeito com mudança de interface | SPEC + design (G2/G3) | sim |
| Defeito de segurança | SPEC normal + revisão obrigatória | sim |
| Defeito em produção (hotfix) | SPEC mínima registrada antes do deploy | sim |

Regra: **se o comportamento esperado muda, é feature de correção** — não é atalho.

---

## 2. Fluxo

```
Defeito reportado
  │
  ▼
Reproduzir + registrar (sintoma, ambiente, passos)
  │
  ▼
Classificar (tabela § 1)
  │
  ├── não muda comportamento → TASK com SPEC simplificada
  └── muda comportamento     → SPEC (G3) [+ design se interface]
  │
  ▼
Causa raiz (obrigatória)
  │
  ▼
Correção mínima (sem refatoração ampla)
  │
  ▼
Teste de regressão que falha sem a correção
  │
  ▼
[G4] suíte + evidência
  │
  ▼
[G5] review
```

---

## 3. Registro obrigatório na TASK

```md
## Defeito
- Sintoma:
- Ambiente / versão:
- Passos de reprodução:
- Comportamento esperado:
- Comportamento observado:
- Impacto:

## Causa raiz
- <descrição>

## Correção
- <o que mudou e por quê>

## Teste de regressão
- Arquivo/ID do teste:
- Evidência de que falha sem a correção:
```

---

## 4. Hotfix

- Pode pular discovery/design se não houver mudança de interface.
- **Não** pode pular SPEC mínima registrada, teste de regressão e review.
- Após o hotfix, abrir tarefa de acompanhamento para remover atalhos.

---

## 5. Checklist

- [ ] Defeito reproduzido e documentado.
- [ ] Classificação aplicada.
- [ ] Causa raiz identificada.
- [ ] Correção no menor escopo possível.
- [ ] Teste de regressão presente e passando.
- [ ] Nenhuma refatoração ampla misturada.
- [ ] Evidência anexada.
- [ ] Review aprovado.

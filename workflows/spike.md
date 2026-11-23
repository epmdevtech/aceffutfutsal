# Fluxo: Spike

Investigação técnica com tempo limitado para reduzir incerteza **antes** de
comprometer uma SPEC ou arquitetura.

---

## 1. Regra

> Spike **não** gera código de produção. Gera conhecimento e uma decisão.

Se a investigação produzir código que você quer reaproveitar, ele passa pelo fluxo
normal de feature (SPEC → TASK → review).

---

## 2. Fluxo

```
Pergunta
  │
  ▼
Declarar timebox + critério de sucesso
  │
  ▼
TASK de spike (sem SPEC de comportamento)
  │
  ▼
Investigação (protótipos descartáveis permitidos em branch isolada)
  │
  ▼
Relatório (docs/ ou ADR)
  │
  ▼
Decisão: adotar | rejeitar | investigar mais
```

---

## 3. Declaração obrigatória

| Campo | Conteúdo |
| --- | --- |
| Pergunta | o que precisa ser respondido |
| Hipótese | o que se espera |
| Timebox | tempo máximo (ex.: 4 horas) |
| Critério de sucesso | como saber que a resposta é suficiente |
| Produto esperado | ADR, nota em `docs/` ou `knowledge/` |

---

## 4. Timebox

- Ao estourar o timebox, a investigação **para** e é reportada.
- Continuar exige nova TASK de spike com justificativa.
- Timebox estourado **não** autoriza commit de código incompleto.

---

## 5. Relatório

```md
## Spike — <pergunta>
- Timebox: <duração>
- Hipótese: <...>
- O que foi investigado: <...>
- Resultado: <...>
- Evidência: <comandos, links, medições>
- Decisão: adotar | rejeitar | investigar mais
- Consequências / próximos passos: <...>
```

Se o resultado for uma decisão arquitetural, ele **DEVE** virar ADR.

---

## 6. Checklist

- [ ] Pergunta única e clara.
- [ ] Timebox declarado.
- [ ] Nenhum código de produção incorporado.
- [ ] Resultado com evidência.
- [ ] Decisão registrada.
- [ ] ADR criada quando a decisão for arquitetural.

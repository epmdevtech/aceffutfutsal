# REV-000 — <Título da Revisão>

```yaml
id: REV-000
task: TASK-000
spec: SPEC-000
type: code             # design | code | design+code
reviewer: <nome>
author: <nome>
date: AAAA-MM-DD
result: pending        # approved | changes-requested | pending
```

> O revisor **não** pode ser o autor da implementação.

---

## 1. Escopo revisado

- Commit/diff:
- Arquivos:
- Evidências de QA consultadas:

## 2. Design review (quando houver interface)

| Item | Conformidade | Observação |
| --- | --- | --- |
| Fluxo conforme design aprovado | | |
| Estados implementados | | |
| Componentes/tokens do design system | | |
| Textos conforme especificado | | |
| Responsividade | | |
| Acessibilidade (teclado, foco, contraste) | | |

## 3. Code review

| Item | Conformidade | Observação |
| --- | --- | --- |
| Atende à SPEC | | |
| Escopo respeitado | | |
| Legibilidade e padrões do projeto | | |
| Testes cobrem o comportamento | | |
| Tratamento de erro | | |
| Segurança (entrada, permissão, segredo) | | |
| Desempenho aceitável | | |
| Documentação atualizada | | |

## 4. Achados

| ID | Severidade | Descrição | Resolução |
| --- | --- | --- | --- |
| A-01 | bloqueante | | |
| A-02 | recomendado | | |
| A-03 | informativo | | |

## 5. Divergências justificadas

| Divergência | Justificativa | Aprovado por |
| --- | --- | --- |
| | | |

## 6. Resultado (G5)

- [ ] Nenhum achado bloqueante pendente.
- [ ] Rastreabilidade verificada (SPEC → TASK → evidências).
- [ ] Nada fora do escopo.

**Decisão:** `approved` | `changes-requested`

| Campo | Valor |
| --- | --- |
| Revisor | |
| Data | |
| Observações finais | |

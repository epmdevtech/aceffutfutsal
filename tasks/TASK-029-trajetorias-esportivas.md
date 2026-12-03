# TASK-029 — Trajetórias esportivas

```yaml
id: TASK-029
owner: EPMDEVTECH
created: 2026-12-03
status: done
spec: SPEC-026
profile: default
```

Implementar a demonstração da [SPEC-026](../specs/SPEC-026-trajetorias-esportivas.md) conforme o [DESIGN-025](../specs/DESIGN-025-trajetorias-esportivas.md). Reusar o roteamento temático, os estilos institucionais e o modo `prototype`, aplicando a elegibilidade no Vite e no SSG. Verificar os dois builds locais e reunir as evidências para G5.

## Handoff — 2026-12-03 — TASK-029

```yaml
task: TASK-029
spec: SPEC-026
from: implementação
to: revisão independente
state: parcial
```

- **Feito:** exemplo textual anônimo disponível na [prévia local](http://localhost:5219/atletas-revelados), com acesso por Formação. Evidências na [REV-027](../reviews/REV-027-trajetorias-esportivas.md).
- **Pendente:** revisão G5 da demonstração e confirmação editorial dos perfis reais.
- **Decisão:** usar o seletor da prévia combinada para determinar a página e o link de Formação.
- **Risco:** os registros consultados documentam etapas da carreira. A diretoria ainda precisa confirmar a trajetória e autorizar o perfil de cada pessoa.
- **Próximo passo:** conferir a demonstração na REV-027 e confirmar com a instituição os perfis que poderão ser apresentados.
- **Arquivos tocados:** dados demonstrativos, página temática, entrada por Formação, Vite, SSG, Playwright e artefatos SDD.

## Encerramento de 2026-12-03

Aceite da demonstração de trajetórias na prévia e de sua exclusão no build público. [Parecer G5](../reviews/REV-027-trajetorias-esportivas.md#aceite-de-2026-12-03).

# SPEC-023 — Jornada de Matrículas

```yaml
id: SPEC-023
owner: EPMDEVTECH
created: 2026-12-02
status: verified
discovery: DISC-022
design: DESIGN-022
tasks: [TASK-026]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-02
```

Aplicar o [DESIGN-022](DESIGN-022-jornada-matriculas.md) em `/matriculas`. O aceite registrado na conversa em 2026-12-02 cobre a prévia de apresentação e o build público local. Usar o catálogo, o canal de contato e as rotas da [SPEC-012](SPEC-012-matricula.md) e da [SPEC-019](SPEC-019-navegacao-por-paginas.md).

| ID | Critério de aceite |
| --- | --- |
| CA-MAT-01 | A chegada direta pela Home ou pelo menu oferece “Consultar categorias”. Um identificador desconhecido usa a versão genérica. O link aponta para a seção de categorias e funciona por teclado. |
| CA-MAT-02 | A consulta feita em Formação mantém a categoria indicada após recarga, inclui a categoria no texto copiável e permite voltar à lista pelo link “Ver outras categorias”. |
| CA-MAT-03 | A primeira etapa indica onde iniciar a conversa e o bloco da mensagem orienta a substituir `[idade]`. A cópia anuncia o resultado e a alternativa manual continua disponível. O perfil oficial abre em nova aba com proteção de contexto. |
| CA-MAT-04 | Os dois builds apresentam os novos textos e links. A visita direta oferece a rota de categorias e o contato mesmo com JavaScript desativado. A página atende aos critérios de foco, contraste e ajuste em telas estreitas. |

## Verificação de 2026-12-03

Aceite da jornada de Matrículas no recorte local apresentado. [Parecer G5](../reviews/REV-024-jornada-matriculas.md#aceite-de-2026-12-03).

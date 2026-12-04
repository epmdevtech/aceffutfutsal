# SPEC-039 — Refinamento da jornada de patrocínio

```yaml
id: SPEC-039
owner: EPMDEVTECH
created: 2026-12-04
status: verified
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-036
design: DESIGN-036
adrs: [ADR-0002]
tasks: [TASK-042]
```

Aplicar o [DESIGN-036](DESIGN-036-jornada-patrocinio.md) em `/apoiadores`, no build público e na prévia `prototype`. Reutilizar a seleção de marcas da [SPEC-004](SPEC-004-vitrine-de-apoiadores.md), a entrada da Home da [SPEC-037](SPEC-037-noticias-galeria-apoiadores-home.md) e o canal institucional da [SPEC-034](SPEC-034-ctas-navegacao.md).

## Recorte com aceite editorial

| Tema | Conteúdo proposto para `/apoiadores` |
| --- | --- |
| Esportivo | A Aceffut conquistou o título Sub-12 do Estadual Novo Futsal Paraná na temporada de 2025. [Balanço da Prefeitura de Toledo](https://www.toledo.pr.gov.br/noticias/gabinete/accefut-apresenta-trofeus-conquistados-e-avalia-acoes-na-temporada-2025) |
| Social | Em junho de 2024, a Prati-Donaduzzi registrou mais de 150 inscritos no projeto de futsal no contraturno escolar nos ginásios do Jardim Europa e do Coopagro, em Toledo. [Prati-Donaduzzi via Sindusfarma](https://sindusfarma.org.br/noticias/empresas-foco/exibir/22848-esporte-transforma-a-realidade-de-quase-3-mil-criancas-no-contraturno-escolar) |

Elessandro / EPMDEVTECH aprovou os dois resumos datados para uso público em Apoiadores em 2026-12-04. Os catálogos da Home e das páginas temáticas seguem suas regras atuais de publicação. A possibilidade autorizada é iniciar uma conversa sobre apoio à formação. A inclusão de modalidades, condições e contrapartidas depende de autorização específica.

## Critérios de aceite

| ID | Resultado verificável |
| --- | --- |
| CA-01 | “Conheça os apoiadores” na Home leva a `/apoiadores`. A página entrega uma apresentação institucional e a vitrine de marcas autorizadas. Com o catálogo atual, exibe Vertys, Primato e Omegasat. Logos mantêm proporções, cores e legibilidade. |
| CA-02 | Com aceite editorial, os dois builds apresentam os dois resumos, cada um acompanhado do período e do link para a fonte. O alcance é histórico e vinculado ao projeto descrito. O acervo em revisão mantém a seleção atual. |
| CA-03 | Existe uma ação principal de contato institucional em `/apoiadores#patrocinio`. Ela usa o perfil oficial do Instagram, em nova aba protegida. A jornada da Home até o contato funciona sem passagem por Matrículas. |
| CA-04 | O painel oferece uma mensagem própria para empresas. O botão copia exatamente o texto exibido, anuncia o resultado e permite seleção manual em caso de falha. Com JavaScript desativado, as informações e o link do perfil permanecem acessíveis. |
| CA-05 | A página funciona entre 320 e 1920 px, com foco visível, contraste AA e alvos de 44 px. Testar a jornada nos dois builds e a preservação da rota única, da vitrine e das regras de demonstração. |

O G5 foi aprovado em 2026-12-04 para o commit `5a3e6b1`. [Evidências e parecer](../reviews/REV-040-jornada-patrocinio.md#parecer-g5)

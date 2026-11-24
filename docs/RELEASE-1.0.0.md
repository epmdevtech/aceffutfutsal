# Checklist de release — ACEFF Futsal 1.0.0

```yaml
version: 1.0.0
candidate: 6cf6cbe
prepared: 2026-11-23
environment: production
approver: pending
status: preparation
```

A versão candidata vem do `package.json`. As mudanças do site estão em `Unreleased` no [CHANGELOG](../CHANGELOG.md) até a publicação. O candidato `6cf6cbe` está na `develop` local e reúne as correções aprovadas de acessibilidade, desempenho, configuração do Wrangler e cobertura dos schemas.

## Pré-requisitos

- [x] G5 aprovado por Elessandro / EPMDEVTECH para `2429b3a`. [REV-001](../reviews/REV-001-site-institucional.md)
- [x] TASK-002 concluída, com testes nos dois cenários de matrícula e evidências de Lighthouse e Orca. [TASK-002](../tasks/TASK-002-qa-desempenho-acessibilidade.md)
- [x] Build local do candidato concluiu e gerou as quatro rotas, sitemap e robots.txt.
- [x] Corrigir a configuração de publicação. O Wrangler 3.114.17 concluiu o dry-run com código 0 usando `wrangler.jsonc` e os assets do build local. [TASK-003](../tasks/TASK-003-wrangler-assets-estaticos.md)
- [x] Teste do emulador local com HTTP 200 nas quatro rotas, sitemap e robots.txt, metadados no artigo e redirecionamento canônico 307. O emulador usou a data de compatibilidade `2025-07-18`.
- [x] G5 da correção da TASK-003 aprovado por Elessandro / EPMDEVTECH para `7167fbb`. [REV-002](../reviews/REV-002-wrangler-assets-estaticos.md)
- [x] Aceite dos controles nativos registrado por Elessandro / EPMDEVTECH na TASK-001. [TASK-001](../tasks/TASK-001-desenvolvimento-site-aceff.md)
- [x] Cobertura unitária do CA-03 validada no trabalho local. [TASK-004](../tasks/TASK-004-cobertura-schemas-zod.md)
- [x] Elessandro / EPMDEVTECH aprovou o G5 para `6cf6cbe` em 2026-11-24. TASK-001 e TASK-004 concluídas e SPEC-001 verificada. [REV-003](../reviews/REV-003-cobertura-schemas-zod.md) · [SPEC-001](../specs/SPEC-001-site-institucional.md)
- [ ] Publicar o candidato e confirmar CI e Quality verdes para o SHA que entrar na `main`. As execuções remotas já registradas verificaram a versão de base `c86fc31`.
- [ ] Confirmar a licença pendente registrada em `PROJECT.md` antes da publicação pública.

## Configuração de produção

- [ ] Criar o ambiente GitHub `production` e configurar o revisor responsável. A consulta ao repositório privado em 2026-11-23 retornou uma lista vazia de ambientes.
- [ ] Configurar os secrets de Cloudflare pelos nomes documentados e confirmar a origem pública em `VITE_SITE_URL`. O formulário usa o Instagram enquanto o número oficial estiver ausente. [Configuração e deploy](DEPLOYMENT.md)
- [ ] Registrar o domínio confirmado e o destino atual de suas rotas ou DNS para um eventual rollback.

## Publicação e rollback

- [ ] Aprovação humana de G6 registrada, versão promovida no changelog e tag criada para o SHA validado.
- [ ] Workflow manual **Deploy Cloudflare** executado na `main`.
- [ ] Verificar home, notícias, artigo e campeonatos, além de galeria, canal de matrícula, Open Graph, sitemap e logs. Registrar data, responsável, URL e resultado.

Se uma rota pública falhar, os metadados apontarem para o destino errado ou o canal de contato apresentar regressão, o responsável de release deve reassumir a versão anterior no Cloudflare. Na primeira publicação, se faltar uma versão anterior, restaure a associação ou o destino de DNS registrado antes da troca. Depois, confirme a resposta do domínio e registre a decisão. O site é estático e o procedimento dispensa migração de dados.

## Aprovação G6

| Campo | Registro |
| --- | --- |
| Responsável | Pendente |
| Data | Pendente |
| SHA, tag e URL publicados | Pendentes |
| Verificação pós-deploy | Pendente |

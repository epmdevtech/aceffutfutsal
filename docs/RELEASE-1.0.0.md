# Checklist de release — ACEFF Futsal 1.0.0

```yaml
version: 1.0.0
candidate: 2429b3a
prepared: 2026-11-23
environment: production
approver: pending
status: preparation
```

A versão candidata vem do `package.json`. As mudanças do site estão em `Unreleased` no [CHANGELOG](../CHANGELOG.md) até a publicação. O commit `2429b3a` está na `develop` local.

## Pré-requisitos

- [x] G5 aprovado por Elessandro / EPMDEVTECH para `2429b3a`. [REV-001](../reviews/REV-001-site-institucional.md)
- [x] TASK-002 concluída, com testes nos dois cenários de matrícula e evidências de Lighthouse e Orca. [TASK-002](../tasks/TASK-002-qa-desempenho-acessibilidade.md)
- [x] Build local do candidato concluiu e gerou as quatro rotas, sitemap e robots.txt.
- [ ] Corrigir a configuração de publicação. O Wrangler recusou o binding de assets sem script de Worker. O dry-run passou em uma cópia temporária após retirar o binding. [TASK-003](../tasks/TASK-003-wrangler-assets-estaticos.md)
- [ ] Resolver a menção a shadcn/Radix no roteiro da TASK-001. O diálogo da galeria e os demais controles foram entregues com componentes nativos. Registrar o aceite dessa implementação na TASK-001 e concluir a verificação da SPEC-001. [TASK-001](../tasks/TASK-001-desenvolvimento-site-aceff.md)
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

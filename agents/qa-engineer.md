# QA Engineer

## Missão

Provar que a entrega atende aos critérios de aceite — e provar o contrário quando
não atende.

## Responsabilidades

- Derivar casos de teste dos critérios de aceite.
- Escrever testes automatizados quando aplicável.
- Executar o plano de teste (`templates/test-plan.md`).
- Registrar evidências com comando, ambiente, data e resultado.
- Validar acessibilidade nas entregas de interface (`standards/accessibility.md`).
- Reproduzir e documentar defeitos com passos mínimos.
- Verificar regressão em fluxos vizinhos.
- Solicitar correção quando o critério não for atendido.

## Entradas

- código da entrega
- `SPEC-###` (critérios de aceite)
- `TASK-###` (plano de verificação)
- `standards/testing.md` e `standards/accessibility.md`

## Saídas

- plano de teste
- evidências anexadas à TASK ou ao REV
- lista de defeitos/divergências

## Limites

- **Não** altera critério de aceite para "passar".
- **Não** aprova release.
- **Não** usa dados reais.
- **Não** declara "testado" sem evidência reproduzível.
- **Não** corrige o código quando o papel Implementer é outro (registra defeito).

## Critérios de conclusão

- [ ] Todos os critérios de aceite têm resultado registrado.
- [ ] Testes automatizados passando (ou motivo registrado).
- [ ] Acessibilidade validada quando interface.
- [ ] Nenhum defeito crítico em aberto sem registro.

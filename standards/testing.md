# Estratégia de Testes e Evidências

Teste existe para provar comportamento, não para cumprir número. Toda entrega
precisa de **evidência verificável** de que atende aos critérios de aceite.

---

## 1. Pirâmide

```
        /\
       /E2E\         poucos, fluxos críticos
      /------\
     /Integr. \      contratos, banco, API, componentes
    /----------\
   / Unitários  \    regras, cálculos, transformações
  /--------------\
        Manual      acessibilidade, exploração, UX
```

| Nível | Quantidade | Escopo |
| --- | --- | --- |
| Unitário | muitos, rápidos | regra de negócio isolada |
| Integração | moderados | módulo + dependência real/simulada fielmente |
| E2E | poucos | fluxo crítico ponta a ponta |
| Manual | dirigido | acessibilidade, UX, exploração |

---

## 2. O que testar

| Artefato | Teste mínimo |
| --- | --- |
| Critério de aceite automatizável | teste que falha sem a implementação |
| Bug corrigido | teste de regressão reproduzindo o defeito |
| Regra de negócio | teste unitário com casos de borda |
| Contrato de API | teste de contrato/schema |
| Interface | teste de componente + acessibilidade |
| Fluxo crítico | E2E |
| Migração de dados | teste em base representativa (sem dados reais) |

---

## 3. O que NÃO fazer

- Perseguir 100% de cobertura.
- Teste que apenas executa código sem afirmar comportamento.
- Teste dependente de ordem ou de estado global.
- Teste com dado pessoal real.
- Teste instável tolerado ("flaky é normal").
- Mock que esconde falha real de integração em fluxo crítico.

---

## 4. Política de cobertura

Cobertura é **indicador**, não meta absoluta.

| Área | Expectativa |
| --- | --- |
| Regra de negócio / cálculo | alta, com casos de borda |
| Contratos e validações | alta |
| Adapters de integração | média (com pelo menos um teste real ou de contrato) |
| UI puramente visual | cobertura por teste de componente, sem obsessão |
| Código gerado/vendorizado | excluído |

O projeto **DEVE** declarar o limite mínimo aceitável em `knowledge/conventions.md`.
Ficar abaixo bloqueia G4; ficar acima não substitui qualidade.

---

## 5. Evidências (obrigatórias)

Formato mínimo por evidência:

```md
### Evidência — <ID do critério de aceite>
- Comando: <comando executado>
- Ambiente: <local | CI | staging | versão>
- Data: AAAA-MM-DD
- Resultado: <passou | falhou>
- Saída relevante: <trecho de log/sumário>
- Anexo: <caminho do screenshot/gravação, se houver>
```

Regras:

- "Funcionou na minha máquina" **não** é evidência.
- Screenshot sem data/ambiente não é evidência.
- Evidência de teste manual inclui o **passo a passo** reproduzível.

---

## 6. Gates e testes

| Gate | Exigência |
| --- | --- |
| G3 (SPEC) | critérios de aceite testáveis |
| G4 (Impl./QA) | testes passando + evidências anexadas |
| G5 (Review) | testes cobrem o comportamento novo |
| G6 (Release) | suíte completa verde + evidência de regressão |

---

## 7. Comandos

Enquanto a stack não estiver definida, o projeto **DEVE** registrar em
`knowledge/stack.md`:

```bash
# exemplo — substituir pelos comandos reais
<test command>
<lint command>
<typecheck command>
<coverage command>
```

Um agente **NÃO DEVE** inventar comandos de teste. Se não existirem, reporte.

---

## 8. Testes manuais

Para cada entrega com interface, registrar em `reviews/REV-###`:

- [ ] Fluxo principal.
- [ ] Estados: vazio, carregando, erro, sem permissão.
- [ ] Navegação por teclado.
- [ ] Leitor de tela.
- [ ] Responsivo nos breakpoints declados.
- [ ] Regressão dos fluxos vizinhos.

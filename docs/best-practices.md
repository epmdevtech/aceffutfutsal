# Boas Práticas

Práticas que reduzem retrabalho e mantêm o processo útil em vez de burocrático.

---

## 1. Escrever SPEC

- **Verificável antes de bonita.** Se não dá para testar, não é critério de aceite.
- **Numerar tudo** (`RF-01`, `CA-01`) para permitir rastreabilidade.
- **Declarar não-objetivos.** O que está fora evita discussão depois.
- **Uma mudança, uma SPEC.** SPEC gigante esconde escopo.
- **Estados e erros explícitos.** O caminho feliz não é o único requisito.
- **Sem solução técnica** na SPEC de comportamento, salvo quando a solução for o requisito.

## 2. Escrever TASK

- Pequena o suficiente para revisar em uma sessão.
- Um objetivo principal; se tiver dois, são duas TASKs.
- Passos de verificação escritos **antes** de implementar.
- Dependências listadas (design, ADR, ambiente, acesso).

## 3. Trabalhar com IA

- Dê **contexto**, não só comando: SPEC + TASK + arquivos afetados.
- Peça **plano antes de código** em mudanças não triviais.
- Exija **evidência** ao final (comando executado, teste passando, saída).
- Peça para a IA **declarar suposições** em vez de preencher lacunas em silêncio.
- Revise o diff, não o resumo do diff.
- Uma sessão, uma TASK. Sessão longa com muitas TASKs perde contexto.
- Ao errar, **pare e reclassifique**: defeito, escopo ou dívida documental.

## 4. Commits e PRs

- Commits atômicos, mensagem no imperativo.
- Conventional Commits: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.
- PR referencia TASK e SPEC.
- PR pequeno revisa melhor; se cresceu, divida.
- Não misture refatoração ampla com feature no mesmo PR.

## 5. Testes

- Teste de regressão para **todo** bug corrigido.
- Teste de aceite para **todo** critério de aceite automatizável.
- Evidência de teste manual com data, ambiente e resultado.
- Não persiga cobertura alta: persiga **risco coberto**.

## 6. Documentação

- Documente o **porquê**, não o **o quê** (o código já diz o quê).
- ADR captura decisão e alternativas descartadas.
- `knowledge/` captura armadilhas que custaram tempo.
- Atualize na mesma entrega; "depois" vira dívida.

## 7. Interface e acessibilidade

- Discovery antes do design; design antes do código.
- Estados obrigatórios: vazio, carregando, erro, sucesso, sem permissão.
- Acessibilidade é critério de aceite, não acabamento.
- Design system é contrato: componente novo entra por ADR/tarefa de design system.

## 8. Anti-padrões

| Anti-padrão | Consequência | Correção |
| --- | --- | --- |
| "Depois eu escrevo a SPEC" | escopo sem controle | SPEC antes (R1) |
| SPEC que descreve a solução toda | vira documentação morta | descrever comportamento |
| Aprovação de SPEC pela IA | risco não avaliado | R12 |
| TASK sem critério de verificação | "pronto" subjetivo | plano de verificação |
| Evidência como "funcionou aqui" | não auditável | comando + saída |
| Refatoração "de passagem" | diff ilegível | TASK separada |
| Docs atualizadas no fim do trimestre | documentação falsa | R13 |
| Exceção não registrada | processo corroído | registrar na TASK |

## 9. Quando o processo parece lento

Ajuste o **perfil de rigor**, não as invariantes:

- protótipo → `profiles/lean.md`;
- produto → `profiles/default.md`;
- domínio crítico/regulado → `profiles/strict.md`.

Se o processo ainda trava, o problema provavelmente é de **clareza de escopo**,
não de cerimônia.

# Perfil: Strict

Para domínio crítico: dados sensíveis, requisitos regulatórios, dinheiro, saúde,
segurança ou contratos com alto custo de erro.

## Gates

| Gate | Exigência |
| --- | --- |
| G0 Contexto | sempre |
| G1 Discovery | **obrigatório** |
| G2 Design | **obrigatório**, com revisão de acessibilidade formal |
| G3 SPEC | **obrigatório**, aprovação humana + revisão de requisitos |
| G4 QA | obrigatório, com plano de teste completo |
| G5 Review | **obrigatório**, com dois revisores em mudanças sensíveis |
| G6 Release | obrigatório, com plano de rollback testado |

## Autonomia

- Padrão: **A1** (supervisionado).
- A IA edita código e docs dentro da TASK, mas não commita sem revisão.
- Nenhuma decisão de dados, segurança ou contrato é tomada pela IA.

## Obrigações adicionais

- ADR para **qualquer** decisão relevante, não só irreversível.
- Análise de impacto em dados e migrações, com plano de rollback.
- Testes de regressão e de contrato obrigatórios.
- Revisão de segurança explícita no REV.
- Trilha de auditoria: quem aprovou o quê e quando.
- Evidência de teste manual em ambiente equivalente à produção.
- Nenhuma exceção de gate sem aprovação formal de risco.

## Dados e privacidade

- Dados reais nunca em ambiente de teste.
- Ambiente de teste com dados sintéticos ou anonimizados.
- Retenção e descarte documentados.
- Acesso a produção nominal e auditável.

## Mudanças de emergência

Hotfix em produção é permitido apenas com:

1. SPEC mínima registrada **antes** do deploy.
2. Review de outra pessoa.
3. Plano de rollback definido.
4. Registro pós-incidente com causa raiz.

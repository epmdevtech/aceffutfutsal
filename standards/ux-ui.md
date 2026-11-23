# Padrão de UX/UI

Define o processo e os critérios mínimos para qualquer mudança de interface.
Aplica-se a web, mobile, desktop ou qualquer superfície com interação humana.

---

## 1. Princípio

> Nenhuma interface vai para o código antes de discovery aprovado (G1) e design
> aprovado (G2).

"Código de rascunho" também é código: se está no repositório, passou do gate.

---

## 2. Processo

```
DISC-###  → problema, usuários, contexto de uso, restrições
   ↓ G1
DESIGN-### → fluxos, telas, estados, componentes, acessibilidade
   ↓ G2
SPEC-###  → comportamento, critérios de aceite, requisitos não funcionais
   ↓ G3
TASK-###  → implementação
```

### 2.1 Discovery (mínimo)

- Problema que a interface resolve.
- Usuários/personas e contexto de uso.
- Tarefas principais (jobs to be done).
- Restrições (dispositivo, idioma, conectividade, acessibilidade).
- Métricas de sucesso.
- Hipóteses e o que ainda é desconhecido.

### 2.2 Design (mínimo)

- Fluxo principal e fluxos alternativos.
- Inventário de telas/estados.
- Estados obrigatórios (§ 3).
- Componentes e tokens usados (ver `design-system.md`).
- Critérios de acessibilidade (ver `accessibility.md`).
- Conteúdo (textos, rótulos, mensagens de erro).
- Comportamento responsivo/adaptativo.
- Estados de dados: vazio, carregando, erro, parcial, sem permissão.

---

## 3. Estados obrigatórios por tela

| Estado | Critério |
| --- | --- |
| Inicial/padrão | conteúdo esperado carregado |
| Vazio | sem dados, com caminho de saída |
| Carregando | feedback imediato, sem layout shift |
| Erro | mensagem acionável, opção de retry |
| Parcial | dados incompletos identificados |
| Sem permissão | explicação e próximo passo |
| Sucesso | confirmação da ação |

Uma tela sem esses estados **não** passa em G2.

---

## 4. Critérios de qualidade de design

- **Hierarquia clara:** ação primária evidente.
- **Consistência:** usa componentes e tokens do design system.
- **Feedback:** toda ação tem resposta visível.
- **Prevenção de erro:** confirmação em ações destrutivas.
- **Reversibilidade:** ação destrutiva com desfazer ou confirmação explícita.
- **Legibilidade:** contraste e tamanho conforme `accessibility.md`.
- **Responsividade:** sem overflow ou corte em breakpoints definidos.
- **Internacionalização:** nenhum texto hardcoded na interface.
- **Conteúdo real:** protótipo com dados realistas, não "lorem ipsum".

---

## 5. Aprovação (G2)

O design está aprovado quando:

- [ ] Discovery referenciado e aprovado.
- [ ] Fluxos e estados documentados.
- [ ] Componentes/tokens mapeados.
- [ ] Critérios de acessibilidade definidos.
- [ ] Textos revisados.
- [ ] Aprovador de design registrou nome e data.

Registro da aprovação: seção `## Aprovação` do `DESIGN-###`.

---

## 6. Revisão pós-implementação (G5)

- [ ] Implementação corresponde ao design aprovado.
- [ ] Estados implementados.
- [ ] Acessibilidade validada.
- [ ] Divergências justificadas e registradas no REV.

Divergência não justificada = defeito.

---

## 7. Alterações depois da aprovação

- Ajuste visual pequeno: registrar no REV de design review.
- Mudança de fluxo, componente ou estado: nova versão do design + novo G2.
- Nunca "ajustar no código" sem atualizar o design.

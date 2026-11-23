# Acessibilidade

Acessibilidade é **critério de aceite** para qualquer interface, não etapa de
acabamento. O nível alvo padrão do framework é **WCAG 2.2 nível AA**.

O projeto **DEVE** declarar o nível alvo no `PROJECT.md` ou no `DESIGN-###`.
Reduzir o nível exige justificativa registrada e aprovação humana.

---

## 1. Requisitos mínimos

| Categoria | Requisito | Critério |
| --- | --- | --- |
| Contraste | texto normal ≥ 4.5:1; texto grande ≥ 3:1 | WCAG 1.4.3 / 1.4.11 |
| Teclado | toda funcionalidade operável por teclado | WCAG 2.1.1 |
| Foco | foco visível e ordem lógica | WCAG 2.4.3 / 2.4.7 |
| Sem armadilha de foco | foco não fica preso | WCAG 2.1.2 |
| Semântica | HTML/papéis corretos, landmarks, títulos hierárquicos | WCAG 1.3.1 / 2.4.6 |
| Nome e rótulo | todo controle tem nome acessível | WCAG 4.1.2 |
| Imagens | `alt` significativo; decorativas com `alt=""` | WCAG 1.1.1 |
| Formulários | rótulo associado, erro identificado e descrito | WCAG 3.3.1 / 3.3.2 |
| Movimento | respeitar `prefers-reduced-motion` | WCAG 2.3.3 |
| Zoom | funcional em 200% sem perda | WCAG 1.4.4 |
| Reflow | sem scroll horizontal em 320px equivalente | WCAG 1.4.10 |
| Alvo de toque | ≥ 24×24 px (ideal 44×44) | WCAG 2.5.8 |
| Idioma | idioma da página declarado | WCAG 3.1.1 |
| Mensagens de status | anunciadas a leitores de tela | WCAG 4.1.3 |

---

## 2. Requisitos por componente

| Componente | Verificações |
| --- | --- |
| Botão | nome acessível, estado desabilitado, foco visível |
| Link | distinto de texto comum, propósito claro |
| Input | rótulo associado, tipo correto, autocomplete quando aplicável |
| Erro | associado ao campo, texto acionável, foco no primeiro erro |
| Modal | foco preso dentro, `Esc` fecha, retorno de foco, `aria-modal` |
| Menu | teclado completo, estado expandido anunciado |
| Tabela | cabeçalhos associados, caption/descrição |
| Imagem | `alt` conforme função |
| Ícone | oculto de leitores ou com rótulo, nunca ambíguo |
| Toast/status | `role="status"` ou `aria-live` adequado |
| Carregando | anunciado, não apenas animação |

---

## 3. Validação

### 3.1 Automatizada

- Linter de acessibilidade no CI (quando a stack permitir).
- Teste de contraste nos tokens.
- Verificação de HTML semântico.

### 3.2 Manual (obrigatória para interface)

- [ ] Navegação completa por teclado.
- [ ] Foco visível em todos os elementos interativos.
- [ ] Leitor de tela no fluxo principal (ex.: NVDA, VoiceOver).
- [ ] Zoom 200% e reflow.
- [ ] Contraste verificado nos estados (padrão, hover, foco, erro, desabilitado).
- [ ] `prefers-reduced-motion` respeitado.
- [ ] Mensagens de erro associadas e anunciadas.

### 3.3 Evidência

Registrar em `reviews/REV-###`:

| Item | Resultado | Como foi verificado |
| --- | --- | --- |
| Teclado | | |
| Foco | | |
| Leitor de tela | | |
| Contraste | | |
| Zoom/reflow | | |

---

## 4. Critérios de aceite (G2 e G5)

- [ ] Nível alvo declarado.
- [ ] Requisitos da § 1 atendidos.
- [ ] Componentes do fluxo verificados (§ 2).
- [ ] Validação manual registrada.
- [ ] Nenhuma barreira conhecida em aberto sem registro e prazo.

Barreira de acessibilidade conhecida e não registrada é **defeito**.

---

## 5. Referências

- WCAG 2.2: <https://www.w3.org/TR/WCAG22/>
- WAI-ARIA Authoring Practices: <https://www.w3.org/WAI/ARIA/apg/>

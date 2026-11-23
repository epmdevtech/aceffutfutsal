# Design System

Define tokens, componentes e a governança visual do projeto. O design system é um
**contrato**: o que está nele pode ser usado; o que não está precisa entrar por
processo.

---

## 1. Estrutura de camadas

```
Tokens primitivos      (cores, escalas, espaçamento, tipografia)
      ↓
Tokens semânticos      (cor de sucesso, cor de erro, superfície, texto)
      ↓
Componentes base       (botão, input, card, modal)
      ↓
Padrões de composição  (formulário, lista, navegação, tabela)
      ↓
Telas                  (apenas composição, sem valores mágicos)
```

**Regra:** telas **NÃO DEVEM** usar valores literais de cor, espaçamento ou
tipografia. Usam tokens.

---

## 2. Tokens

### 2.1 Categorias mínimas

| Categoria | Exemplos |
| --- | --- |
| Cor | primária, secundária, superfície, texto, borda, feedback |
| Espaçamento | escala (4/8/12/16/24/32...) |
| Tipografia | família, tamanho, peso, altura de linha |
| Raio | borda, canto |
| Sombra/elevação | níveis |
| Movimento | duração, curva |
| Breakpoints | pontos de quebra |
| Z-index | camadas |

### 2.2 Regras de token

- Nome semântico, não visual (`color-danger`, não `color-red`).
- Um token tem um único significado em todo o produto.
- Tokens são versionados; remoção exige depreciação.
- Valor vive na fonte de verdade (arquivo de tokens), não na tela.

---

## 3. Componentes

### 3.1 Ficha obrigatória de componente

| Campo | Conteúdo |
| --- | --- |
| Nome | |
| Propósito | |
| Anatomia | partes e slots |
| Variantes | |
| Tamanhos | |
| Estados | padrão, hover, foco, ativo, desabilitado, erro, carregando |
| Tokens usados | |
| Acessibilidade | papel, rótulos, teclado, foco |
| Conteúdo | limites de texto, i18n |
| Não use para | casos proibidos |
| Exemplos | uso correto/incorreto |

Sem ficha, o componente **não** entra no design system.

### 3.2 Estados mínimos

Todo componente interativo **DEVE** definir: padrão, hover (quando aplicável),
foco visível, ativo, desabilitado. Componentes de formulário **DEVEM** definir
também: erro, sucesso (quando houver), carregando.

---

## 4. Governança

| Mudança | Processo |
| --- | --- |
| Novo token | tarefa de design system + atualização de documentação |
| Novo componente | ficha + design review + acessibilidade |
| Alteração de componente existente | verificar impacto em todos os usos |
| Remoção/depreciação | ciclo de depreciação com aviso e versão |
| Correção de bug visual | tarefa de correção com evidência |

Componente novo ou alterado que quebra usos existentes **DEVE** gerar ADR.

---

## 5. Versionamento

- O design system segue SemVer.
- `major`: remoção/alteração incompatível.
- `minor`: novo componente/token compatível.
- `patch`: correção visual compatível.
- Toda versão relevante é registrada no `CHANGELOG.md` do projeto.

---

## 6. Critérios de aceite

- [ ] Nenhum valor mágico em tela.
- [ ] Todos os estados definidos e implementados.
- [ ] Acessibilidade conforme `accessibility.md`.
- [ ] Componentes documentados com ficha.
- [ ] Sem duplicação de componente com mesma função.
- [ ] Textos externalizados (i18n).

# DESIGN-001 — Site Institucional e Blog da ACEFF Futsal

```yaml
id: DESIGN-001
title: Site Institucional e Blog da ACEFF Futsal
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-001
related: [SPEC-001, TASK-001]
created: 2026-11-23
updated: 2026-11-23
level: AA
```

Proposta para revisão de Elessandro / EPMDEVTECH, baseada no [DISC-001](DISC-001-site-institucional.md), na [SPEC-001](SPEC-001-site-institucional.md) e no trabalho local da [TASK-001](../tasks/TASK-001-desenvolvimento-site-aceff.md). O código local serviu de referência visual. Os comportamentos descritos aqui são critérios para a revisão e para o QA.

## 1. Fluxos

- **Interesse em matrícula.** Na home, o responsável conhece a proposta e abre a seção de interesse. Preenche nome do responsável, nome do atleta, idade e telefone com DDD. Com o número oficial configurado, o site prepara a mensagem e abre o WhatsApp para o responsável revisar e enviar. Se o navegador bloquear a abertura, a tela oferece um botão para abrir o mesmo link.
- **Galeria.** O visitante escolhe uma categoria, abre uma foto, navega pelas imagens do filtro atual e fecha a visualização. O foco retorna à miniatura que abriu o diálogo.
- **Notícias e competições.** O visitante abre a listagem, usa busca e categoria em conjunto, lê uma notícia e volta à listagem ou compartilha o link. A página de campeonatos permite consultar competições e seguir para notícias relacionadas quando houver conteúdo validado.
- **Localização e dúvidas.** O visitante expande uma pergunta frequente, consulta o endereço e pode copiá-lo ou abrir a rota. O endereço permanece disponível em texto caso o mapa falhe.

## 2. Telas e estados

| Tela ou fluxo | Inicial e sucesso | Vazio ou parcial | Carregamento ou erro | Permissão ou disponibilidade |
| --- | --- | --- | --- | --- |
| Home `/` | Foto real e ações no hero. Seções Sobre, Formação, Metodologia, Competições, Atletas, Galeria, Apoiadores, Interesse, FAQ e Localização | Horários e vagas pendentes remetem ao contato. Apoiadores sem material validado usam texto confirmado | Imagens reservam espaço. Se uma imagem falhar, títulos e ações continuam disponíveis | Conteúdo público. Endereço e link de rota funcionam com o mapa indisponível |
| Galeria e diálogo | Filtro ativo, grade de fotos, legenda e controles anterior, próxima e fechar | Categoria vazia explica o estado e oferece restaurar o filtro “Todos” | Foto ampliada reserva espaço. Uma falha mantém a legenda e os controles para sair ou avançar | Conteúdo público. Fotos seguem o inventário e a validação editorial |
| Formulário de interesse | Campos rotulados e mensagem preparada. A tela indica como abrir o WhatsApp | Campos opcionais podem ficar vazios. Campos obrigatórios incompletos recebem orientação junto ao campo | Durante o processamento, evitar acionamento duplicado. Preservar os valores em erro de validação e focar o primeiro campo inválido | Sem número oficial, informar indisponibilidade e oferecer o perfil institucional sem carregar os dados do formulário no link |
| `/noticias` | Cards de artigos publicados, busca e filtro por categoria | Sem resultados, informar e oferecer limpar a busca e os filtros | Texto e links disponíveis no HTML inicial. Se uma capa falhar, preservar título e link do card | Conteúdo público. Rascunhos ficam fora da listagem |
| `/noticias/:slug` | Título, resumo, conteúdo, capa quando disponível e ações de compartilhamento | Capa e notícias relacionadas podem estar ausentes. Artigo indisponível oferece retorno à listagem | Texto disponível no HTML inicial. Se a cópia do link falhar, permitir seleção manual | Rascunhos indisponíveis publicamente. Cópia negada pelo navegador tem alternativa manual |
| `/campeonatos` | Registros de competições com informações confirmadas | Sem registros confirmados, informar a disponibilidade de futuras publicações e manter link para notícias | Conteúdo inicial em HTML. Falha de mídia preserva a informação textual | Conteúdo público |

## 3. Componentes e tokens

| Componente | Composição e estados |
| --- | --- |
| Cabeçalho e rodapé | Marca, navegação, links de contato e créditos. Menu compacto fechado ou expandido. Link com foco visível e indicação da página atual quando aplicável |
| Ações e campos | Botão primário em âmbar, ação secundária com borda e ação de ícone com nome acessível. Campos com rótulo, padrão, foco, erro com texto, processamento e indisponibilidade |
| Cards e filtros | Card de conteúdo com título e mídia opcional. Filtros exibem seleção por texto, estilo e estado anunciado. Conteúdo vazio recebe ação de recuperação |
| Diálogo, FAQ e avisos | Diálogo com título e controles. Perguntas com estado expandido ou recolhido. Avisos de validação e confirmação usam texto além da cor |

Os [estilos existentes](../src/styles/globals.css) definem vermelho institucional (`--color-primary`), superfície escura (`--color-secondary`) e âmbar de ação (`--color-accent` e `--color-accent-hover`). A composição usa fotografias auditadas, texto claro, fonte de sistema, escala de espaçamento Tailwind e cantos arredondados em cards, campos e ações. Na revisão visual, verificar as combinações de contraste e os estados padrão, hover, foco, ativo e desabilitado.

## 4. Conteúdo para revisão

| Local | Texto proposto ou regra editorial |
| --- | --- |
| Hero | “Conheça a ACEFF” e “Tenho interesse em uma aula experimental” |
| Busca e filtros | “Pesquisar notícias”, “Nenhuma notícia encontrada” e “Limpar filtros” |
| WhatsApp | “Abrir WhatsApp” e “Sua mensagem está pronta para você revisar e enviar.” Se indisponível, “Fale com a ACEFF pelo Instagram.” |
| Localização | “Traçar rota”, “Copiar endereço” e “Endereço copiado” |
| Galeria | “Abrir foto ampliada”, “Imagem anterior”, “Próxima imagem” e “Fechar visualização” |
| Conteúdo institucional e editorial | Confirmar com a instituição fatos sobre atletas e títulos, mídia e marcas de apoiadores. Usar descrições respeitosas nas fotos de menores e manter dados pendentes sob sinalização ou nos canais oficiais |

## 5. Responsividade e acessibilidade

- Validar a 375, 390, 768, 1366 e 1920 px. Em telas estreitas, empilhar conteúdo e campos, permitir a quebra de linha dos filtros e manter os controles da galeria acessíveis. Em telas largas, usar colunas onde houver espaço e limitar a largura de leitura. O cabeçalho local usa menu compacto abaixo de `xl`.
- Aplicar WCAG 2.1 AA conforme RNF-02. Verificar também alvos de toque de pelo menos 24 × 24 px conforme o [padrão de acessibilidade](../standards/accessibility.md). Testar reflow a 320 px equivalentes, zoom a 200%, contraste de 4,5:1 para texto normal e 3:1 para texto grande, foco visível e movimento reduzido.
- Testar teclado e leitor de tela no menu, filtros, diálogo, formulário e FAQ. O diálogo recebe foco ao abrir, mantém `Tab` e `Shift+Tab` dentro dele, navega com as setas, fecha com `Esc` e devolve o foco à miniatura. Rótulos, estados de seleção, erros de campo e confirmações de cópia devem ser anunciados.

## 6. Critérios de aceite visual

- [ ] A home apresenta as seções na ordem proposta, com foto real no hero e ações legíveis nos cinco viewports.
- [ ] Galeria, busca de notícias, FAQ e formulário podem ser operados pelo teclado e apresentam os estados descritos.
- [ ] O formulário abre apenas o destino configurado e oferece o canal institucional quando o número oficial estiver indisponível.
- [ ] Títulos, conteúdo editorial e ações principais permanecem legíveis com falha de mídia e zoom a 200%.
- [ ] Revisão editorial e evidências de acessibilidade registradas na TASK ou na revisão correspondente.

## 7. Aprovação (G2)

| Campo | Valor |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-11-23 |
| Registro | Aprovação explícita do DESIGN-001 na conversa de retomada da TASK-001 |

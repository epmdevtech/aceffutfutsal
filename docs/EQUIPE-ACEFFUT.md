# Equipe Aceffut — apresentação demonstrativa

Os dez nomes, papéis, textos e retratos da prévia são fictícios. A [SPEC-018](../specs/SPEC-018-publicacao-equipe.md) restringe a demonstração à prévia combinada opt-in. O build padrão exibe a seção e os atalhos quando há um cadastro oficial com retratos autorizados. O catálogo `src/data/team.ts` aceita nome, retrato e respectiva procedência, função, formação, especializações, CREF quando aplicável, experiência, categorias, polo e apresentação. Preencha `officialTeam` com dados confirmados e use caminhos de imagens autorizadas em `public/images/`. O componente aceita o catálogo oficial sem o aviso demonstrativo.

Os arquivos em `src/assets/team-demo/` são copiados somente para `build/prototype`, quando a prévia usa a demonstração. Para conferi-la, execute `pnpm build:prototype` e `pnpm preview:prototype` e abra `http://127.0.0.1:5219/equipe`. Não há requisições a servidores de fotos na renderização.

## Conferência editorial

A pesquisa encontrou créditos de fotografia em fontes editoriais, mas não confirmou permissão comercial para um conjunto completo de retratos dos dez profissionais. A pesquisa incluiu a categoria de treinadores do [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Futsal_coaches). As fontes abaixo confirmam as referências esportivas do brief e não são fontes de arte utilizada no site.

| Referência | Histórico verificado | Fonte |
| --- | --- | --- |
| Fernando Ferretti | Cinco títulos de LNF e conquistas internacionais pelo Jaraguá | [LNF](https://lnfoficial.com.br/noticias/morre-fernando-ferretti-tecnico-multicampeao-no-futsal/) |
| Marquinhos Xavier | LNF de 2015 pela ACBF e Copa do Mundo FIFA de 2024 pelo Brasil | [LNF](https://lnfoficial.com.br/noticias/confirmado-o-curso-de-treinadores-da-cbfs/) · [CBF](https://www.cbf.com.br/selecao-brasileira/noticias/futsal/a/marquinhos-xavier-completa-nove-anos-a-frente-da-selecao-brasileira-de-futsal) |
| Paulo César de Oliveira | Quatro títulos de LNF e passagem pela Seleção, com o Mundial de 2008 | [LNF](https://lnfoficial.com.br/noticias/os-tecnicos-mais-vitoriosos-da-liga-nacional-de-futsal/) · [CBFS](https://cbfs.com.br/site/noticia_det.asp?cod=3131) |
| Cidão | Títulos de 2012 e 2013 pela Intelli | [LNF](https://lnfoficial.com.br/noticias/um-seleto-time-de-treinadores-campeoes-da-lnf/) |
| Vander Iacovino | LNF de 2014 pelo Brasil Kirin e de 2017 pelo Joinville | [LNF](https://lnfoficial.com.br/noticias/vander-iacovino-e-o-novo-gerente-do-futsal-corinthiano/) |
| Sérgio Lacerda | Dois títulos consecutivos pelo Pato, em 2018 e 2019 | [LNF](https://lnfoficial.com.br/noticias/um-seleto-time-de-treinadores-campeoes-da-lnf/) |
| Wilson Sabóia | Comando da Seleção feminina e título invicto em torneio internacional | [CBF](https://www.cbf.com.br/selecao-brasileira/noticias/se/a/wilson-saboia-celebra-tricampeonato-invicto-do-brasil-e-projeta-mundial-apos-tricampeonato) |
| Cris Souza | Libertadores, títulos nacionais e reconhecimento internacional | [CBFS](https://cbfs.com.br/site/noticia_det.asp?cod=4410) |
| Serginho Schiochet | Mundial de 1992 como atleta e atuação como técnico da Seleção | [LNF](https://lnfoficial.com.br/noticias/serginho-schiochet-compara-concordia-de-2013-com-marreco-de-2021/) |
| Paulo Mussalém | LNF de 2004 e 2009 pela ACBF | [LNF](https://lnfoficial.com.br/noticias/um-seleto-time-de-treinadores-campeoes-da-lnf/) |

## Procedência dos retratos utilizados

Origem dos dez retratos: ferramenta integrada OpenAI ImageGen, geração individual para esta prévia, sem fotografia de referência. Arquivos WebP de 600 × 800 px, nomeados de `01.webp` a `10.webp`. Uso previsto: apresentação comercial da Aceffut. Aplicam-se os [Termos de Uso da OpenAI](https://openai.com/policies/terms-of-use/). Não foi usada licença de fotografia de terceiros.

Prompt comum aplicado às dez imagens:

> Photorealistic editorial portrait for a fictional Brazilian futsal coaching staff, companion images share the same understated professional sports editorial photography. One entirely fictional adult only, {subject}. Portrait orientation 3:4, mid-torso crop, centered with generous headroom, full head and clear natural face, relaxed confident expression, camera at eye level, realistic indoor arena daylight, natural colors, soft background but recognizable indoor sports setting. No other people, no logos, no graphics, no lettering or watermarks. Do not depict or imitate any real coach or public figure. Asset {id}.

| Arquivo | Variação do prompt |
| --- | --- |
| 01.webp | woman in her early 40s, dark curly hair tied back, medium-brown skin, burgundy coaching polo, indoor court sideline |
| 02.webp | man in his late 40s, light-brown skin, short salt-and-pepper hair, charcoal track jacket, near an indoor goal |
| 03.webp | woman in her early 30s, brown skin, short natural curls, navy training shirt, softly blurred bleachers |
| 04.webp | man in his early 50s, olive skin, shaved head and neat beard, burgundy polo, beside court markings |
| 05.webp | woman in her mid 40s, light skin, dark blond hair tied low, charcoal quarter-zip, arena entry near the court |
| 06.webp | man in his mid 30s, dark skin, short cropped hair, deep navy coaching polo, softly blurred goal and net |
| 07.webp | woman in her late 30s, dark straight shoulder-length hair, light olive skin, burgundy track jacket, indoor court wall |
| 08.webp | man in his late 50s, light skin, gray hair and beard, black training polo, gym bleachers in soft focus |
| 09.webp | woman in her mid 30s, dark skin, braids tied back, dark gray coaching shirt, indoor wooden court in background |
| 10.webp | man in his early 40s, medium-brown skin, wavy short black hair, charcoal coaching jacket, softly blurred sports hall |

# DISC-007 — Restauração da direção de arte da ACEFF

```yaml
id: DISC-007
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
related: [DESIGN-007, SPEC-007]
```

Famílias que consultam as turmas, atletas que revêm registros da equipe e potenciais apoiadores precisam reconhecer a ACEFF pelas fotografias e pelas marcas apresentadas no contexto adequado. A visita pode começar pelo celular, pela home, por uma notícia ou pela galeria. Os controles de navegação e de ampliação precisam funcionar com toque e teclado.

O enquadramento fotográfico da TASK-009 recuperou elementos das imagens, mas mudou a composição do hero e deixou espaços laterais nas células da galeria. Treinos e notícias ainda apresentam fotos em caixas. A demonstração da galeria mostra um aviso editorial interno e usa um modo que omite os três logotipos presentes na demonstração de apoiadores. A seção “A ACEFF em quadra” repete a função editorial da galeria. O diagnóstico compara as referências fornecidas, a versão aprovada em `93aaf1b` e os builds locais. [Evidências](../docs/audits/PREMIUM_VISUAL_RESTORATION.md)

## Sucesso

- Reconhecer o hero anterior pela estrutura, hierarquia e fotografia, com rostos e taça visíveis nos viewports testados.
- Reconhecer na galeria a sequência de seis imagens em quatro grupos visuais, com destaque vertical, sem áreas artificiais em volta das fotos.
- Consultar campeonatos pela navegação existente, abrir a galeria completa quando houver acervo elegível e ampliar as fotos integralmente.
- Ver Vertys, Primato e Omegasat na mesma prévia local da galeria, com identificação de demonstração comercial e os controles de publicação vigentes.
- Conferir a comparação visual em nove viewports e preservar rotas, acessibilidade e entrega estática.

## Hipóteses e limites

- A equipe campeã é a primeira candidata para o hero. A viabilidade depende da posição dos rostos em relação aos textos na versão restaurada, especialmente em 320 e 390 px.
- O acervo tem fotos reaproveitáveis em proporções diferentes. O encaixe final depende da inspeção dos recortes por foto. A curadoria pode trocar a posição ou o arquivo dentro do acervo real quando o recorte comprometer o assunto.
- A aprovação da restauração autoriza a revisão visual do protótipo. A liberação pública de cada foto e marca depende dos registros institucionais existentes.
- Formulários, textos institucionais, identidade visual, ferramentas, SEO, infraestrutura e publicação fora da prévia seguem os contratos atuais.

## Aprovação

G1 aprovado por Elessandro / EPMDEVTECH em 2026-11-24.

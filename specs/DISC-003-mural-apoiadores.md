# DISC-003 — Mural de apoiadores da ACEFF Futsal

```yaml
id: DISC-003
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-24
related: [DESIGN-003, SPEC-003, TASK-006]
```

## Problema e público

A seção de apoiadores da home repete dados cadastrais, avisos e links. O visitante encontra 14 referências com vínculo a confirmar e nenhum logotipo dedicado. O mural deve dar visibilidade a marcas que a ACEFF aprovar e orientar empresas interessadas em conversar com a instituição.

| Público | Necessidade |
| --- | --- |
| Visitante | Saber quem apoia a ACEFF e reconhecer as marcas |
| Apoiador | Ter sua marca identificada com o arquivo e o destino autorizados |
| Empresa interessada | Chegar ao canal institucional de contato |
| ACEFF e EPM DevTech | Revisar o protótipo e controlar publicações sem backend |

## Evidência e restrições

- A linha de base é a `develop` no commit `adabd59`. A seção mantém a âncora `#patrocinadores`.
- O inventário local tem 14 vínculos pendentes e zero logotipos dedicados. Fotos de uniformes são referência histórica e não fornecem arquivos de marca.
- Há fontes institucionais consultadas, mas o vínculo, a versão do logotipo e a autorização de uso permanecem pendentes. [Inventário interno](../docs/audits/SPONSOR_LOGO_WALL.md)
- A seção de captação conserva o destino `#matricula`, que atende pelo canal institucional configurado e oferece o Instagram da ACEFF quando necessário.
- Nenhuma classificação comercial será inferida do inventário. A simulação separada usa nomes em tipografia neutra, com indicação de demonstração e sem links para destinos pendentes.

## Como medir

Comparar capturas da seção nas seis larguras do briefing, testar visibilidade por ambiente, conferir os ativos e links no build e verificar o acesso ao contato por teclado.

## Aprovação G1

Aprovado por Elessandro / EPMDEVTECH em 2026-11-24 na conversa da TASK-006.

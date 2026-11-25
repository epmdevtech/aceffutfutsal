# Auditoria e Inventário de Imagens — ACEFF Futsal

Este documento detalha o inventário, catalogação e plano de uso de todas as fotografias fornecidas no diretório local `/home/elessandro/Imagens/aceffutsal`.

> **Aviso de Privacidade e Ética:** Todas as imagens envolvem atletas, treinadores e torcedores da ACEFF. As imagens originais foram mantidas intactas em seu diretório de origem. No projeto web, as imagens foram convertidas para WebP responsivo de alta qualidade com tags `alt` descritivas e respeitosas.

## Tabela de Inventário

| Arquivo Original | Formato | Dimensões | Tamanho | Categoria | Finalidade no Site | Arquivo Otimizado |
| :--- | :---: | :---: | :---: | :--- | :--- | :--- |
| `atleta_com_bola.jpg` | JPEG | 2774x2774 | 922.6 KB | Jogos | Domínio e Habilidade Técnica | `/images/athletes/atleta-conducao-bola.webp` |
| `atleta_destaque_1.jpg` | JPEG | 4096x4096 | 1944.7 KB | Atletas | Jovem Atleta em Foco | `/images/athletes/atleta-destaque-1.webp` |
| `atleta_destaque_2.jpg` | JPEG | 960x960 | 336.2 KB | Atletas | Atleta em Destaque | `/images/athletes/atleta-destaque-2.webp` |
| `campeao_acefut.webp` | WEBP | 1170x780 | 186.2 KB | Campeonatos | Equipe Campeã ACEFF Futsal | `/images/hero/hero-champion.webp` |
| `campeao_acefut_2.webp` | WEBP | 1170x780 | 125.1 KB | Campeonatos | Celebração do Título | `/images/championships/conquista-trofeu.webp` |
| `comemoracao-atleta.jpg` | JPEG | 2688x2688 | 1792.7 KB | Comemorações | A Vibração da Vitória | `/images/celebrations/comemoracao-gol.webp` |
| `familia_aceffut.webp` | WEBP | 1170x780 | 210.1 KB | Institucional | Família ACEFF e Comunidade | `/images/institutional/familia-aceffut.webp` |
| `formaçaõ_time.jpg` | JPEG | 1080x1350 | 238.2 KB | Jogos | Formação em Quadra | `/images/matches/formacao-time-quadra.webp` |
| `icon-acefut.jpg` | JPEG | 150x150 | 5.9 KB | Identidade | Escudo Oficial ACEFF | `/images/brand/logo.webp` |
| `idealizadores_aceffutsal.jpg` | JPEG | 1080x1363 | 351.6 KB | Institucional | Idealizadores e Liderança | `/images/institutional/idealizadores.webp` |
| `quadra_tecnico.jpg` | JPEG | 2560x2560 | 1203.9 KB | Institucional | Treinamento e Disciplina em Quadra | `/images/institutional/treino-quadra.webp` |
| `treinador_time.jpg` | JPEG | 1080x1350 | 261.2 KB | Institucional | Orientação e Formação Técnica | `/images/institutional/treinador-orientacao.webp` |
| `volta_olimpica.webp` | WEBP | 1170x780 | 145.4 KB | Campeonatos | Volta Olímpica e Comemoração | `/images/championships/volta-olimpica.webp` |

## Diretrizes de Uso no Front-end

1. **Hero Principal**: Usa `/images/hero/hero-champion.webp` (1170 × 780) e sua variante integral de 640 px. O desktop recorta a área do fundo em torno do grupo e da taça. Em telas estreitas, a foto aparece na proporção original após as chamadas para ação.
2. **Sobre e Metodologia**:
   - `/images/institutional/idealizadores.webp` (Fundadores e coordenação)
   - `/images/institutional/treinador-orientacao.webp` (Acompanhamento e metodologia)
   - `/images/institutional/treino-quadra.webp` (Treinamentos e disciplina)
   - `/images/institutional/familia-aceffut.webp` (Integração e comunidade)
3. **Campeonatos e galeria**:
   - `/images/championships/conquista-trofeu.webp` na seleção da galeria.
   - `/images/championships/volta-olimpica.webp` na galeria e nos metadados de Campeonatos.
   - `/images/championships/campeao-equipe.webp` registrado no inventário histórico. A foto da equipe segue em uso no hero.
4. **Atletas e Jogos**:
   - `/images/athletes/atleta-conducao-bola.webp`
   - `/images/athletes/atleta-destaque-1.webp`
   - `/images/athletes/atleta-destaque-2.webp`
   - `/images/matches/formacao-time-quadra.webp`
   - `/images/celebrations/comemoracao-gol.webp`
5. **Identidade Visual**:
   - `/images/brand/logo.webp` e `/images/brand/icon-acefut.jpg`
   - `/images/brand/aceff-crest-v2.webp` e ícones de navegador gerados por `scripts/generate-brand-icons.py`

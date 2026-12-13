# Distribuição da página e da interface

Usamos Chromium headless, DPR 1, movimento reduzido, fontes locais carregadas, imagens locais decodificadas e fundo sRGB. As capturas no topo e de página inteira registram os pixels compostos pelo navegador, incluindo texto suavizado, sombras e transparências. O build foi gerado pelos scripts de produção em diretório temporário. A porta 5219 já servia outro sitemap. Para preservar esse serviço, o Playwright respondeu às requisições da página com os arquivos do dist isolado. O endereço desconhecido recebe 404.html pelo interceptador. O status de rede em produção e a cartografia online ficam fora da medição.

Para cada cenário, dom.json registra caixas CSS, destinos, dimensões e cores computadas. A máscara monocromática vem de uma captura instrumental em que um filtro SVG faz cada img, vídeo ou iframe pintar verde conforme seu alfa. O navegador conserva recorte, empilhamento e transparência. O script reconhece pixels com G − max(R,B) > 180. Assim, letras e superfícies que cobrem fotos permanecem na interface. A máscara exclui fotos, artes, logos e escudo; SVGs funcionais continuam na medição. Áreas brancas opacas dentro do arquivo de mídia também são excluídas. O mapa usa o estado local sem tiles remotos. O recorte inicial usa o topo da máscara integral.

Em cada PNG amostramos um ponto a cada 8 px em ambos os eixos, origem (2,2). A coluna total usa todas as amostras; interface usa apenas as amostras fora da máscara e renormaliza para 100%. A mídia é uma parcela do total e se sobrepõe às cinco famílias da leitura total. As regras ordenadas são:

1. Branco/off-white se o menor canal for ≥224 e a amplitude RGB ≤26.
2. Vermelho se H∈[0°,18°] ou [335°,360°], S≥0,42 e V≥0,10. Inclui vinho escuro.
3. Dourado se H∈[35°,55°], S≥0,34 e V≥0,42.
4. Neutro se S<0,42 ou V<0,10. Demais amostras vão para outras cores.

A família dourada pode incluir suavização de glifos, tons quentes e detalhes que não usam token dourado. A grade deslocada para (6,6) deu diferença máxima de 3,062 pontos percentuais entre estimativas de família no conjunto completo. É sensibilidade de amostragem, não intervalo estatístico. Antialiasing, limites HSV e pixels semitransparentes introduzem incerteza adicional sem limite estimado. Evitar interpretar décimos como precisão institucional. Uma comparação futura deve manter as mesmas regras e confirmar áreas ambíguas sobre a máscara.

## Consolidação por rota

Média aritmética das cinco páginas inteiras, mesmo peso para cada dispositivo, sem ponderação por tráfego. Valores em %. A [planilha integral](evidence/measurements/distribuicao.csv) contém total e interface por rota, recorte e tamanho com três casas, mídia e sensibilidade. As [máscaras](evidence/measurements/) são PNGs binários.

### Interface

| Rota | Branco | Vermelho | Dourado | Neutros | Outras | Mídia no total | Diagnóstico |
|---|---:|---:|---:|---:|---:|---:|---|
| / | 66.75 | 30.18 | 0.13 | 1.83 | 1.11 | 27.15 | Painel e foto abrem a leitura |
| /sobre | 64.06 | 30.92 | 0.18 | 3.50 | 1.34 | 16.66 | Painel dos idealizadores |
| /formacao | 25.58 | 69.65 | 0.40 | 2.78 | 1.59 | 16.33 | Método e painel dominam |
| /galeria | 54.98 | 42.44 | 0.08 | 1.71 | 0.77 | 46.43 | Mídia ocupa grande área |
| /apoiadores | 65.54 | 30.06 | 0.13 | 2.97 | 1.30 | 0.67 | Mural em superfície clara |
| /matriculas | 65.66 | 30.19 | 0.14 | 2.93 | 1.09 | 0.18 | Contato e polo ativo em vinho |
| /noticias | 64.11 | 31.80 | 0.09 | 3.13 | 0.88 | 9.28 | Busca e leitura claras |
| /noticias/metodologia-iniciacao-ao-rendimento | 67.94 | 26.93 | 0.17 | 3.33 | 1.63 | 12.71 | Coluna editorial clara |
| /pagina-inexistente | 42.81 | 54.14 | 0.08 | 2.01 | 0.96 | 0.51 | Rodapé pesa em página curta |
| /noticias/artigo-inexistente | 42.82 | 54.13 | 0.08 | 2.00 | 0.96 | 0.51 | Fallback do slug |

### Total

| Rota | Branco | Vermelho | Dourado | Neutros | Outras | Mídia no total | Diagnóstico |
|---|---:|---:|---:|---:|---:|---:|---|
| / | 48.89 | 24.05 | 0.65 | 15.27 | 11.14 | 27.15 | Painel e foto abrem a leitura |
| /sobre | 53.75 | 26.63 | 0.51 | 12.44 | 6.67 | 16.66 | Painel dos idealizadores |
| /formacao | 21.62 | 58.94 | 0.65 | 9.69 | 9.10 | 16.33 | Método e painel dominam |
| /galeria | 30.56 | 25.05 | 1.09 | 26.62 | 16.68 | 46.43 | Mídia ocupa grande área |
| /apoiadores | 65.16 | 30.17 | 0.15 | 3.13 | 1.39 | 0.67 | Mural em superfície clara |
| /matriculas | 65.56 | 30.25 | 0.14 | 2.97 | 1.09 | 0.18 | Contato e polo ativo em vinho |
| /noticias | 58.51 | 29.01 | 0.34 | 8.16 | 3.99 | 9.28 | Busca e leitura claras |
| /noticias/metodologia-iniciacao-ao-rendimento | 59.59 | 23.78 | 0.51 | 10.24 | 5.88 | 12.71 | Coluna editorial clara |
| /pagina-inexistente | 42.66 | 54.17 | 0.08 | 2.14 | 0.95 | 0.51 | Rodapé pesa em página curta |
| /noticias/artigo-inexistente | 42.67 | 54.16 | 0.08 | 2.14 | 0.96 | 0.51 | Fallback do slug |

## 360 × 800 · interface da página inteira

| Rota e captura | Branco | Vermelho | Dourado | Neutros | Outras | Mídia no total | Diagnóstico |
|---|---:|---:|---:|---:|---:|---:|---|
| [/](evidence/screenshots/home-360-pagina.png) | 60.36 | 34.45 | 0.20 | 3.08 | 1.90 | 23.52 | Painel e foto abrem a leitura |
| [/sobre](evidence/screenshots/sobre-360-pagina.png) | 58.16 | 34.47 | 0.32 | 4.90 | 2.15 | 16.06 | Painel dos idealizadores |
| [/formacao](evidence/screenshots/formacao-360-pagina.png) | 19.50 | 73.68 | 0.66 | 3.66 | 2.50 | 16.28 | Método e painel dominam |
| [/galeria](evidence/screenshots/galeria-360-pagina.png) | 50.12 | 46.09 | 0.07 | 2.78 | 0.95 | 66.70 | Mídia ocupa grande área |
| [/apoiadores](evidence/screenshots/apoiadores-360-pagina.png) | 59.35 | 34.18 | 0.19 | 4.34 | 1.94 | 0.92 | Mural em superfície clara |
| [/matriculas](evidence/screenshots/matriculas-360-pagina.png) | 57.18 | 36.39 | 0.22 | 4.43 | 1.78 | 0.26 | Contato e polo ativo em vinho |
| [/noticias](evidence/screenshots/noticias-360-pagina.png) | 56.95 | 37.48 | 0.18 | 4.09 | 1.31 | 14.31 | Busca e leitura claras |
| [/noticias/metodologia-iniciacao-ao-rendimento](evidence/screenshots/noticias_metodologia-iniciacao-ao-rendimento-360-pagina.png) | 59.37 | 32.74 | 0.27 | 5.11 | 2.50 | 13.28 | Coluna editorial clara |
| [/pagina-inexistente](evidence/screenshots/pagina-inexistente-360-pagina.png) | 29.73 | 66.02 | 0.09 | 2.61 | 1.55 | 0.77 | Rodapé pesa em página curta |
| [/noticias/artigo-inexistente](evidence/screenshots/noticias_artigo-inexistente-360-pagina.png) | 29.74 | 65.98 | 0.09 | 2.61 | 1.58 | 0.77 | Fallback do slug |

## 390 × 844 · interface da página inteira

| Rota e captura | Branco | Vermelho | Dourado | Neutros | Outras | Mídia no total | Diagnóstico |
|---|---:|---:|---:|---:|---:|---:|---|
| [/](evidence/screenshots/home-390-pagina.png) | 61.24 | 34.60 | 0.23 | 2.33 | 1.60 | 25.44 | Painel e foto abrem a leitura |
| [/sobre](evidence/screenshots/sobre-390-pagina.png) | 58.24 | 34.98 | 0.27 | 4.55 | 1.96 | 17.45 | Painel dos idealizadores |
| [/formacao](evidence/screenshots/formacao-390-pagina.png) | 19.50 | 73.95 | 0.52 | 3.71 | 2.32 | 17.79 | Método e painel dominam |
| [/galeria](evidence/screenshots/galeria-390-pagina.png) | 41.00 | 55.42 | 0.17 | 2.21 | 1.20 | 38.55 | Mídia ocupa grande área |
| [/apoiadores](evidence/screenshots/apoiadores-390-pagina.png) | 59.12 | 34.68 | 0.17 | 4.19 | 1.84 | 0.80 | Mural em superfície clara |
| [/matriculas](evidence/screenshots/matriculas-390-pagina.png) | 58.64 | 36.09 | 0.19 | 3.57 | 1.51 | 0.26 | Contato e polo ativo em vinho |
| [/noticias](evidence/screenshots/noticias-390-pagina.png) | 55.62 | 38.11 | 0.12 | 4.81 | 1.35 | 13.58 | Busca e leitura claras |
| [/noticias/metodologia-iniciacao-ao-rendimento](evidence/screenshots/noticias_metodologia-iniciacao-ao-rendimento-390-pagina.png) | 59.69 | 32.80 | 0.25 | 4.78 | 2.49 | 14.34 | Coluna editorial clara |
| [/pagina-inexistente](evidence/screenshots/pagina-inexistente-390-pagina.png) | 28.32 | 66.68 | 0.11 | 3.38 | 1.52 | 0.72 | Rodapé pesa em página curta |
| [/noticias/artigo-inexistente](evidence/screenshots/noticias_artigo-inexistente-390-pagina.png) | 28.32 | 66.68 | 0.11 | 3.38 | 1.52 | 0.72 | Fallback do slug |

## 768 × 1024 · interface da página inteira

| Rota e captura | Branco | Vermelho | Dourado | Neutros | Outras | Mídia no total | Diagnóstico |
|---|---:|---:|---:|---:|---:|---:|---|
| [/](evidence/screenshots/home-768-pagina.png) | 63.96 | 33.17 | 0.12 | 1.77 | 0.98 | 28.38 | Painel e foto abrem a leitura |
| [/sobre](evidence/screenshots/sobre-768-pagina.png) | 58.43 | 36.53 | 0.18 | 3.54 | 1.31 | 16.28 | Painel dos idealizadores |
| [/formacao](evidence/screenshots/formacao-768-pagina.png) | 23.80 | 71.95 | 0.33 | 2.44 | 1.48 | 23.27 | Método e painel dominam |
| [/galeria](evidence/screenshots/galeria-768-pagina.png) | 51.75 | 45.67 | 0.10 | 1.66 | 0.82 | 58.98 | Mídia ocupa grande área |
| [/apoiadores](evidence/screenshots/apoiadores-768-pagina.png) | 63.13 | 32.43 | 0.14 | 2.86 | 1.45 | 0.74 | Mural em superfície clara |
| [/matriculas](evidence/screenshots/matriculas-768-pagina.png) | 65.25 | 31.61 | 0.16 | 2.15 | 0.83 | 0.18 | Contato e polo ativo em vinho |
| [/noticias](evidence/screenshots/noticias-768-pagina.png) | 63.93 | 32.10 | 0.06 | 3.11 | 0.81 | 8.32 | Busca e leitura claras |
| [/noticias/metodologia-iniciacao-ao-rendimento](evidence/screenshots/noticias_metodologia-iniciacao-ao-rendimento-768-pagina.png) | 65.44 | 29.67 | 0.16 | 3.21 | 1.52 | 17.54 | Coluna editorial clara |
| [/pagina-inexistente](evidence/screenshots/pagina-inexistente-768-pagina.png) | 38.19 | 59.22 | 0.11 | 1.64 | 0.85 | 0.54 | Rodapé pesa em página curta |
| [/noticias/artigo-inexistente](evidence/screenshots/noticias_artigo-inexistente-768-pagina.png) | 38.19 | 59.22 | 0.11 | 1.62 | 0.86 | 0.54 | Fallback do slug |

## 1440 × 900 · interface da página inteira

| Rota e captura | Branco | Vermelho | Dourado | Neutros | Outras | Mídia no total | Diagnóstico |
|---|---:|---:|---:|---:|---:|---:|---|
| [/](evidence/screenshots/home-1440-pagina.png) | 72.85 | 25.28 | 0.07 | 1.17 | 0.63 | 32.23 | Painel e foto abrem a leitura |
| [/sobre](evidence/screenshots/sobre-1440-pagina.png) | 70.29 | 26.26 | 0.06 | 2.64 | 0.75 | 19.15 | Painel dos idealizadores |
| [/formacao](evidence/screenshots/formacao-1440-pagina.png) | 31.01 | 65.19 | 0.30 | 2.51 | 0.98 | 13.88 | Método e painel dominam |
| [/galeria](evidence/screenshots/galeria-1440-pagina.png) | 63.40 | 34.84 | 0.05 | 1.17 | 0.55 | 38.81 | Mídia ocupa grande área |
| [/apoiadores](evidence/screenshots/apoiadores-1440-pagina.png) | 72.59 | 24.63 | 0.09 | 1.97 | 0.72 | 0.49 | Mural em superfície clara |
| [/matriculas](evidence/screenshots/matriculas-1440-pagina.png) | 72.30 | 24.52 | 0.08 | 2.38 | 0.72 | 0.12 | Contato e polo ativo em vinho |
| [/noticias](evidence/screenshots/noticias-1440-pagina.png) | 71.48 | 25.85 | 0.04 | 2.10 | 0.53 | 5.82 | Busca e leitura claras |
| [/noticias/metodologia-iniciacao-ao-rendimento](evidence/screenshots/noticias_metodologia-iniciacao-ao-rendimento-1440-pagina.png) | 76.56 | 20.21 | 0.11 | 2.13 | 0.99 | 10.40 | Coluna editorial clara |
| [/pagina-inexistente](evidence/screenshots/pagina-inexistente-1440-pagina.png) | 55.09 | 43.33 | 0.06 | 1.04 | 0.47 | 0.32 | Rodapé pesa em página curta |
| [/noticias/artigo-inexistente](evidence/screenshots/noticias_artigo-inexistente-1440-pagina.png) | 55.10 | 43.34 | 0.06 | 1.03 | 0.48 | 0.32 | Fallback do slug |

## 1920 × 1080 · interface da página inteira

| Rota e captura | Branco | Vermelho | Dourado | Neutros | Outras | Mídia no total | Diagnóstico |
|---|---:|---:|---:|---:|---:|---:|---|
| [/](evidence/screenshots/home-1920-pagina.png) | 75.36 | 23.39 | 0.05 | 0.78 | 0.43 | 26.17 | Painel e foto abrem a leitura |
| [/sobre](evidence/screenshots/sobre-1920-pagina.png) | 75.19 | 22.36 | 0.04 | 1.88 | 0.54 | 14.37 | Painel dos idealizadores |
| [/formacao](evidence/screenshots/formacao-1920-pagina.png) | 34.08 | 63.45 | 0.21 | 1.59 | 0.68 | 10.41 | Método e painel dominam |
| [/galeria](evidence/screenshots/galeria-1920-pagina.png) | 68.66 | 30.20 | 0.03 | 0.75 | 0.36 | 29.11 | Mídia ocupa grande área |
| [/apoiadores](evidence/screenshots/apoiadores-1920-pagina.png) | 73.53 | 24.39 | 0.07 | 1.48 | 0.54 | 0.37 | Mural em superfície clara |
| [/matriculas](evidence/screenshots/matriculas-1920-pagina.png) | 74.92 | 22.32 | 0.05 | 2.10 | 0.61 | 0.09 | Contato e polo ativo em vinho |
| [/noticias](evidence/screenshots/noticias-1920-pagina.png) | 72.57 | 25.46 | 0.03 | 1.55 | 0.39 | 4.37 | Busca e leitura claras |
| [/noticias/metodologia-iniciacao-ao-rendimento](evidence/screenshots/noticias_metodologia-iniciacao-ao-rendimento-1920-pagina.png) | 78.64 | 19.22 | 0.07 | 1.43 | 0.64 | 8.00 | Coluna editorial clara |
| [/pagina-inexistente](evidence/screenshots/pagina-inexistente-1920-pagina.png) | 62.73 | 35.47 | 0.04 | 1.38 | 0.38 | 0.18 | Rodapé pesa em página curta |
| [/noticias/artigo-inexistente](evidence/screenshots/noticias_artigo-inexistente-1920-pagina.png) | 62.76 | 35.44 | 0.04 | 1.39 | 0.38 | 0.18 | Fallback do slug |

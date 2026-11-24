#!/usr/bin/env python3
import os
from PIL import Image

SOURCE_DIR = "/home/elessandro/Imagens/aceffutsal"
PUBLIC_IMAGES_DIR = "public/images"
DOCS_DIR = "docs"

CATEGORIES = {
    "campeao_acefut.webp": {
        "dest": ["hero/hero-champion.webp", "championships/campeao-equipe.webp"],
        "category": "Campeonatos",
        "title": "Equipe da ACEFF com troféu",
        "is_hero": True,
    },
    "campeao_acefut_2.webp": {
        "dest": ["championships/conquista-trofeu.webp"],
        "category": "Campeonatos",
        "title": "Celebração com o troféu",
        "is_hero": False,
    },
    "volta_olimpica.webp": {
        "dest": ["championships/volta-olimpica.webp"],
        "category": "Campeonatos",
        "title": "Volta Olímpica e Comemoração",
        "is_hero": False,
    },
    "comemoracao-atleta.jpg": {
        "dest": ["celebrations/comemoracao-gol.webp"],
        "category": "Comemorações",
        "title": "Comemoração em quadra",
        "is_hero": False,
    },
    "familia_aceffut.webp": {
        "dest": ["institutional/familia-aceffut.webp"],
        "category": "Institucional",
        "title": "Família ACEFF e Comunidade",
        "is_hero": False,
    },
    "formaçaõ_time.jpg": {
        "dest": ["matches/formacao-time-quadra.webp"],
        "category": "Jogos",
        "title": "Formação em Quadra",
        "is_hero": False,
    },
    "treinador_time.jpg": {
        "dest": ["institutional/treinador-orientacao.webp"],
        "category": "Institucional",
        "title": "Orientação e Formação Técnica",
        "is_hero": False,
    },
    "quadra_tecnico.jpg": {
        "dest": ["institutional/treino-quadra.webp"],
        "category": "Institucional",
        "title": "Treinamento e Disciplina em Quadra",
        "is_hero": False,
    },
    "idealizadores_aceffutsal.jpg": {
        "dest": ["institutional/idealizadores.webp"],
        "category": "Institucional",
        "title": "Idealizadores e Liderança",
        "is_hero": False,
    },
    "atleta_com_bola.jpg": {
        "dest": ["athletes/atleta-conducao-bola.webp"],
        "category": "Jogos",
        "title": "Domínio e Habilidade Técnica",
        "is_hero": False,
    },
    "atleta_destaque_1.jpg": {
        "dest": ["athletes/atleta-destaque-1.webp"],
        "category": "Atletas",
        "title": "Jovem Atleta em Foco",
        "is_hero": False,
    },
    "atleta_destaque_2.jpg": {
        "dest": ["athletes/atleta-destaque-2.webp"],
        "category": "Atletas",
        "title": "Atleta em Destaque",
        "is_hero": False,
    },
    "icon-acefut.jpg": {
        "dest": ["brand/logo.webp", "brand/icon-acefut.jpg"],
        "category": "Identidade",
        "title": "Escudo Oficial ACEFF",
        "is_hero": False,
    }
}

os.makedirs(DOCS_DIR, exist_ok=True)
for sub in ["hero", "matches", "championships", "celebrations", "athletes", "institutional", "sponsors", "thumbnails", "brand"]:
    os.makedirs(os.path.join(PUBLIC_IMAGES_DIR, sub), exist_ok=True)
os.makedirs("public/favicon", exist_ok=True)

audit_records = []

for filename in sorted(os.listdir(SOURCE_DIR)):
    src_path = os.path.join(SOURCE_DIR, filename)
    if not os.path.isfile(src_path):
        continue

    file_size = os.path.getsize(src_path)
    with Image.open(src_path) as img:
        width, height = img.size
        img_format = img.format
        mode = img.mode

        meta = CATEGORIES.get(filename, {
            "dest": [f"institutional/{filename}.webp"],
            "category": "Geral",
            "title": filename,
            "is_hero": False,
        })

        # Save optimized WebP destinations
        optimized_paths = []
        for d in meta["dest"]:
            out_path = os.path.join(PUBLIC_IMAGES_DIR, d)
            os.makedirs(os.path.dirname(out_path), exist_ok=True)

            # Max width 1920 for web
            target_img = img.copy()
            if target_img.mode in ("RGBA", "P"):
                target_img = target_img.convert("RGB")

            if target_img.width > 1920 or target_img.height > 1920:
                target_img.thumbnail((1920, 1920), Image.Resampling.LANCZOS)

            if d.endswith(".jpg"):
                target_img.save(out_path, "JPEG", quality=90, optimize=True)
            else:
                target_img.save(out_path, "WEBP", quality=85, method=6)

            optimized_paths.append("/images/" + d)

        if meta["is_hero"]:
            # Match the centered object-fit crop of the hero on tall phones.
            portrait_width = min(width, height * 5 // 6)
            left = (width - portrait_width) // 2
            portrait = img.crop((left, 0, left + portrait_width, height)).convert("RGB")
            portrait.thumbnail((650, 780), Image.Resampling.LANCZOS)
            portrait.save(
                os.path.join(PUBLIC_IMAGES_DIR, "hero/hero-champion-portrait.webp"),
                "WEBP", quality=72, method=6
            )

        # Derive the gallery thumbnail and the narrow variant.
        thumb_name = os.path.splitext(os.path.basename(meta["dest"][0]))[0] + "-thumb.webp"
        thumb_out = os.path.join(PUBLIC_IMAGES_DIR, "thumbnails", thumb_name)
        thumb_img = img.copy().convert("RGB")
        thumb_img.thumbnail((600, 600), Image.Resampling.LANCZOS)
        thumb_img.save(thumb_out, "WEBP", quality=80)
        thumb_url = f"/images/thumbnails/{thumb_name}"
        if meta["category"] != "Identidade":
            thumb_img.thumbnail((320, 600), Image.Resampling.LANCZOS)
            narrow_name = thumb_name.replace("-thumb.webp", "-320.webp")
            thumb_img.save(os.path.join(PUBLIC_IMAGES_DIR, "thumbnails", narrow_name), "WEBP", quality=80)

        # If it's icon-acefut, also save favicon
        if filename == "icon-acefut.jpg":
            fav = img.copy().convert("RGBA")
            fav.resize((64, 64), Image.Resampling.LANCZOS).save("public/favicon/favicon.png", "PNG")

        audit_records.append({
            "original_file": filename,
            "format": img_format,
            "dimensions": f"{width}x{height}",
            "size_kb": f"{file_size / 1024:.1f} KB",
            "category": meta["category"],
            "title": meta["title"],
            "optimized": optimized_paths[0],
            "thumbnail": thumb_url
        })

# Generate docs/IMAGE_AUDIT.md
audit_md = """# Auditoria e Inventário de Imagens — ACEFF Futsal

Este documento detalha o inventário, catalogação e plano de uso de todas as fotografias fornecidas no diretório local `/home/elessandro/Imagens/aceffutsal`.

> **Aviso de Privacidade e Ética:** Todas as imagens envolvem atletas, treinadores e torcedores da ACEFF. As imagens originais foram mantidas intactas em seu diretório de origem. No projeto web, as imagens foram convertidas para WebP responsivo de alta qualidade com tags `alt` descritivas e respeitosas.

## Tabela de Inventário

| Arquivo Original | Formato | Dimensões | Tamanho | Categoria | Finalidade no Site | Arquivo Otimizado |
| :--- | :---: | :---: | :---: | :--- | :--- | :--- |
"""

for r in audit_records:
    audit_md += f"| `{r['original_file']}` | {r['format']} | {r['dimensions']} | {r['size_kb']} | {r['category']} | {r['title']} | `{r['optimized']}` |\n"

audit_md += """
## Diretrizes de Uso no Front-end

1. **Hero Principal**: Usa `/images/hero/hero-champion.webp` (1170 × 780) e seleciona `/images/hero/hero-champion-portrait.webp` (650 × 780) em telas estreitas e altas. A derivada reproduz o recorte central da fotografia.
2. **Sobre e Metodologia**:
   - `/images/institutional/idealizadores.webp` (Fundadores e coordenação)
   - `/images/institutional/treinador-orientacao.webp` (Acompanhamento e metodologia)
   - `/images/institutional/treino-quadra.webp` (Treinamentos e disciplina)
   - `/images/institutional/familia-aceffut.webp` (Integração e comunidade)
3. **Competições**:
   - `/images/championships/campeao-equipe.webp`
   - `/images/championships/conquista-trofeu.webp`
   - `/images/championships/volta-olimpica.webp`
4. **Atletas e Jogos**:
   - `/images/athletes/atleta-conducao-bola.webp`
   - `/images/athletes/atleta-destaque-1.webp`
   - `/images/athletes/atleta-destaque-2.webp`
   - `/images/matches/formacao-time-quadra.webp`
   - `/images/celebrations/comemoracao-gol.webp`
5. **Identidade Visual**:
   - `/images/brand/logo.webp` e `/images/brand/icon-acefut.jpg`
   - `/favicon/favicon.png`
"""

with open("docs/IMAGE_AUDIT.md", "w", encoding="utf-8") as f:
    f.write(audit_md)

print(f"Auditoria concluída! {len(audit_records)} imagens processadas.")

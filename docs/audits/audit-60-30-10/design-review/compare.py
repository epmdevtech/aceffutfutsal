"""Reuse the audit classifier and calculate normalized families and contrast."""
import csv
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

here = Path(__file__).resolve().parent
audit = here.parent / "evidence"
output_dir = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else here
measurements = output_dir / "measurements"

with TemporaryDirectory(prefix="aceff-603010-") as working:
    root = Path(working)
    shutil.copyfile(audit / "measure.py", root / "measure.py")
    (root / "screenshots").symlink_to(output_dir / "screenshots")
    (root / "measurements").mkdir()
    for file in [measurements / "dom.json", *measurements.glob("*-mask.png")]:
        (root / "measurements" / file.name).symlink_to(file)
    subprocess.run([sys.executable, str(root / "measure.py")], check=True)
    shutil.copyfile(root / "measurements/distribuicao.csv", measurements / "distribuicao.csv")

families = ["branco", "vermelho", "dourado"]
with (measurements / "normalizacao.csv").open("w") as output:
    writer = csv.writer(output)
    writer.writerow(["versao", "rota", "largura", "recorte", *families,
                     "neutros_brutos", "outras_brutas", *[f"{f}_normalizado" for f in families]])
    for version, file in (("AS-IS", audit / "measurements/distribuicao.csv"),
                          ("TO-BE", measurements / "distribuicao.csv")):
        with file.open() as data:
            for row in csv.DictReader(data):
                if row["denominador"] != "interface" or row["rota"] not in ("/", "/formacao"):
                    continue
                values = [float(row[f]) for f in families]
                total = sum(values)
                normalized = [round(100 * value / total, 3) for value in values] if total else ["N/D"] * len(families)
                writer.writerow([version, row["rota"], row["largura"], row["recorte"],
                                 *values, row["neutros"], row["outras"], *normalized])


def luminance(color):
    rgb = [int(color[i:i+2], 16) / 255 for i in (1, 3, 5)]
    linear = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in rgb]
    return sum(a * b for a, b in zip(linear, (0.2126, 0.7152, 0.0722)))


pairs = [
    ("CTA primário", "#FFFFFF", "#700C12", 4.5),
    ("CTA primário hover", "#FFFFFF", "#59090E", 4.5),
    ("CTA primário active / rodapé / painel ativo", "#FFFFFF", "#420609", 4.5),
    ("Hero / abertura Formação", "#FFFFFF", "#790E20", 4.5),
    ("CTA estratégico", "#252122", "#D0AE5F", 4.5),
    ("CTA estratégico hover", "#252122", "#F2EFEC", 4.5),
    ("CTA estratégico active", "#252122", "#C6A04A", 4.5),
    ("Foco inverso contra abertura", "#FFFFFF", "#790E20", 3),
    ("Foco inverso contra rodapé", "#F3E7E8", "#420609", 3),
    ("Limite CTA estratégico normal", "#D0AE5F", "#790E20", 3),
    ("Limite CTA estratégico hover", "#F2EFEC", "#790E20", 3),
    ("Limite CTA estratégico active", "#C6A04A", "#790E20", 3),
    ("Link, texto bordô", "#700C12", "#FFFFFF", 4.5),
    ("Foco claro, anel bordô", "#700C12", "#FFFFFF", 3),
    ("Texto principal", "#252122", "#FFFFFF", 4.5),
    ("Texto secundário editorial", "#514744", "#FFFFFF", 4.5),
    ("Texto secundário editorial off-white", "#514744", "#F7F5F5", 4.5),
    ("Dourado sobre branco", "#D0AE5F", "#FFFFFF", 3),
    ("Dourado escuro sobre branco", "#C6A04A", "#FFFFFF", 3),
    ("Subtítulo sobre bordô", "#D0AE5F", "#790E20", 4.5),
    ("Marcador inativo", "#987C79", "#F7F3EF", 3),
    ("Borda campo", "#71686A", "#FFFFFF", 3),
]
with (measurements / "contrastes.csv").open("w") as output:
    writer = csv.writer(output)
    writer.writerow(["uso", "primeiro_plano", "fundo", "razao", "minimo", "resultado"])
    for label, first, second, threshold in pairs:
        low, high = sorted([luminance(first), luminance(second)])
        ratio = (high + 0.05) / (low + 0.05)
        writer.writerow([label, first, second, f"{ratio:.2f}", threshold,
                         "Passa" if ratio >= threshold else "Falha"])

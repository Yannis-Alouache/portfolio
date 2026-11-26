"""Génère les dérivés WebP des visuels de la section projets.

- <base>-card.webp : largeur max 1400 px, qualité 82 (fenêtre du mock-up + anneau du hero)
- <base>-aura.webp : 40 px de large, flou et saturé (halo du plateau, aucun filtre CSS)
"""
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter

IMG_DIR = Path(__file__).resolve().parents[1] / "src" / "Assets" / "Images"

FILES = [
    "delizo-1.png",
    "falcon-marketing-1.png",
    "mycarz-1.png",
    "e-taxi.png",
    "drivetty.png",
    "poke-maniaque.png",
    "angryllama.png",
    "gothic-vania-1.png",
    "obarbeuc.png",
]

MAX_CARD_WIDTH = 1400
CARD_QUALITY = 82


def stem(path: Path) -> str:
    return path.stem


for name in FILES:
    source = IMG_DIR / name
    image = Image.open(source).convert("RGB")

    card = image.copy()
    if card.width > MAX_CARD_WIDTH:
        height = round(card.height * MAX_CARD_WIDTH / card.width)
        card = card.resize((MAX_CARD_WIDTH, height), Image.LANCZOS)
    card_path = IMG_DIR / f"{stem(source)}-card.webp"
    card.save(card_path, "WEBP", quality=CARD_QUALITY, method=6)

    aura = image.copy()
    aura_height = round(aura.height * 40 / aura.width)
    aura = aura.resize((40, max(1, aura_height)), Image.LANCZOS)
    aura = aura.filter(ImageFilter.GaussianBlur(3))
    aura = ImageEnhance.Color(aura).enhance(1.45)
    aura = ImageEnhance.Brightness(aura).enhance(0.92)
    aura_path = IMG_DIR / f"{stem(source)}-aura.webp"
    aura.save(aura_path, "WEBP", quality=72, method=6)

    print(
        f"{name:28} {source.stat().st_size / 1024:7.0f} Ko  ->  "
        f"carte {card.size[0]}px {card_path.stat().st_size / 1024:6.1f} Ko   "
        f"aura {aura.size[0]}px {aura_path.stat().st_size / 1024:4.1f} Ko"
    )

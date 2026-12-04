"""Prepare public images: logo alpha, slug JPEGs, cover plates/phones/logos."""

from __future__ import annotations

import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "public" / "images"
RAW = ROOT / "_raw"
RAW.mkdir(exist_ok=True)

FONT = Path(r"C:/Windows/Fonts/arialbd.ttf")


def save_jpeg(im: Image.Image, dest: Path, quality: int = 88) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    rgb = im.convert("RGB")
    rgb.save(dest, "JPEG", quality=quality, optimize=True)


def stash(name: str) -> Path:
    src = ROOT / name
    dest = RAW / name
    if src.exists() and src.resolve() != dest.resolve():
        shutil.copy2(src, dest)
    return dest if dest.exists() else src


def logo_transparent() -> None:
    src = stash("Biểu trưng MTX xanh sinh thái.png")
    im = Image.open(src).convert("RGBA")
    pixels = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if r < 40 and g < 40 and b < 40:
                pixels[x, y] = (r, g, b, 0)
    # Trim empty margins
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im.save(ROOT / "logo-mtx.png", "PNG")
    print("logo", im.size)


def cover_rect(im: Image.Image, box: tuple[int, int, int, int], color: tuple[int, int, int]) -> None:
    draw = ImageDraw.Draw(im)
    draw.rectangle(box, fill=color)


def blur_box(im: Image.Image, box: tuple[int, int, int, int], radius: int = 18) -> None:
    region = im.crop(box).filter(ImageFilter.GaussianBlur(radius))
    im.paste(region, box[:2])


def fit_text(
    draw: ImageDraw.ImageDraw,
    text: str,
    box: tuple[int, int, int, int],
    fill: tuple[int, int, int],
    max_size: int,
) -> None:
    x0, y0, x1, y1 = box
    width, height = x1 - x0, y1 - y0
    size = max_size
    while size >= 18:
        font = ImageFont.truetype(str(FONT), size)
        bbox = draw.textbbox((0, 0), text, font=font)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        if tw <= width and th <= height:
            draw.text(
                (x0 + (width - tw) / 2, y0 + (height - th) / 2 - bbox[1] * 0.1),
                text,
                font=font,
                fill=fill,
            )
            return
        size -= 2
    font = ImageFont.truetype(str(FONT), 18)
    draw.text((x0, y0), text, font=font, fill=fill)


def process_kitchen() -> tuple[int, int]:
    src = stash("z6486716868073_d7465f31f37b74547ae955626e29d302.jpg.webp")
    im = Image.open(src).convert("RGB")
    # Cut freezer globe (top-right) — keep worker + drain machine.
    im = im.crop((0, 220, 720, 1280))
    save_jpeg(im, ROOT / "work-thong-cong-bep.jpg")
    print("kitchen crop", im.size)
    return im.size


def process_wc() -> tuple[int, int]:
    src = stash("z6472022146034_a6479a1c5d0628280b37c6f40fc54366.jpg.webp")
    im = Image.open(src).convert("RGB")
    save_jpeg(im, ROOT / "work-thong-cong-wc.jpg")
    return im.size


def process_septic_hose() -> tuple[int, int]:
    src = stash(
        "1796015239481_149876523406110304_149876523406110304_c7bb26d91e14f18838548f89900efdd7.jpg"
    )
    im = Image.open(src).convert("RGB")
    save_jpeg(im, ROOT / "work-hut-ham-cau-ong.jpg")
    return im.size


def process_dig() -> tuple[int, int]:
    src = stash(
        "1796015239537_149876523406110304_149876523406110304_458ac313f9079890b7502f62890f9fa3.jpg"
    )
    im = Image.open(src).convert("RGB")
    save_jpeg(im, ROOT / "work-dao-ong.jpg")
    return im.size


def process_floor() -> tuple[int, int]:
    src = stash(
        "1796015239528_149876523406110304_149876523406110304_b2fa03d9bbd4b99bfaa6989846c3d59e.jpg"
    )
    im = Image.open(src).convert("RGB")
    blur_box(im, (0, 1120, 260, 1360), 28)
    blur_box(im, (0, 1185, 210, 1310), 32)
    save_jpeg(im, ROOT / "work-be-san.jpg")
    return im.size


def process_yard() -> tuple[int, int]:
    src = stash(
        "1796015239559_149876523406110304_149876523406110304_0334fc2cdab0780ce16fbce169ca44b1.jpg"
    )
    im = Image.open(src).convert("RGB")
    # Blur vehicle plates (left SUV, right white car).
    blur_box(im, (180, 1180, 420, 1280), 22)
    blur_box(im, (2100, 1280, 2320, 1380), 22)
    save_jpeg(im, ROOT / "work-hien-truong.jpg")
    return im.size


def sample_median(im: Image.Image, box: tuple[int, int, int, int]) -> tuple[int, int, int]:
    region = im.crop(box)
    pixels = list(region.getdata())
    n = max(len(pixels), 1)
    r = sum(p[0] for p in pixels) // n
    g = sum(p[1] for p in pixels) // n
    b = sum(p[2] for p in pixels) // n
    return (r, g, b)


def process_floor_hose() -> tuple[int, int]:
    src = stash(
        "1796015239518_149876523406110304_149876523406110304_11c68fadad2e8613f183ea88f4b88c04.jpg"
    )
    im = Image.open(src).convert("RGB")
    im = im.crop((0, 220, 1920, 2560))
    save_jpeg(im, ROOT / "work-be-san-ong-xanh.jpg")
    return im.size


def process_wc_overflow() -> tuple[int, int]:
    src = stash("z6348062675520_0c34b95995de155da074937db08d07d3.jpg.webp")
    im = Image.open(src).convert("RGB")
    im = im.crop((0, 0, 590, 980))
    save_jpeg(im, ROOT / "work-thong-cong-wc-tran.jpg")
    return im.size


def process_tank_side() -> tuple[int, int]:
    import cv2
    import numpy as np

    src = stash(
        "1796015239550_149876523406110304_149876523406110304_64ee20d7e71391b66401d3364a536afe.jpg"
    )
    im = Image.open(src).convert("RGB")
    im = im.crop((0, 40, 1750, 2500))
    bgr = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    height, width = bgr.shape[:2]
    roi = np.zeros((height, width), np.uint8)
    cv2.rectangle(roi, (180, 820), (1680, 1480), 255, -1)
    blue = cv2.inRange(hsv, np.array([90, 60, 30]), np.array([140, 255, 230]))
    mask = cv2.dilate(cv2.bitwise_and(blue, roi), np.ones((7, 7), np.uint8), iterations=2)
    out = cv2.inpaint(bgr, mask, 8, cv2.INPAINT_TELEA)
    hsv2 = cv2.cvtColor(out, cv2.COLOR_BGR2HSV)
    blue2 = cv2.inRange(hsv2, np.array([90, 60, 30]), np.array([140, 255, 230]))
    mask2 = cv2.dilate(cv2.bitwise_and(blue2, roi), np.ones((5, 5), np.uint8), iterations=1)
    out = cv2.inpaint(out, mask2, 5, cv2.INPAINT_NS)
    rgb = Image.fromarray(cv2.cvtColor(out, cv2.COLOR_BGR2RGB))
    paint_tank_brand(rgb)
    save_jpeg(rgb, ROOT / "work-xe-bon-hong.jpg")
    return rgb.size


def paint_tank_brand(im: Image.Image) -> None:
    """Stencil-style lettering matching the original tank paint (no 0786 / plate)."""
    width, height = im.size
    layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    fill = (48, 70, 138, 255)

    def draw_spaced(
        xy: tuple[int, int],
        text: str,
        font: ImageFont.FreeTypeFont,
        tracking: int,
    ) -> None:
        x, y = xy
        for ch in text:
            for ox, oy in ((-2, 0), (2, 0), (0, -1), (0, 1), (-1, -1), (1, 1), (0, 0)):
                draw.text((x + ox, y + oy), ch, font=font, fill=fill)
            x += int(draw.textlength(ch, font=font)) + tracking

    font1 = ImageFont.truetype(str(FONT), 90)
    font2 = ImageFont.truetype(str(FONT), 86)
    font3 = ImageFont.truetype(str(FONT), 56)
    draw_spaced((240, 920), "MÔI TRƯỜNG XANH", font1, -6)
    draw_spaced((300, 1028), "HÚT HẦM CẦU", font2, -5)
    draw_spaced((340, 1140), "0962.928.125", font3, 0)

    bbox = layer.getbbox()
    if bbox:
        band = layer.crop(bbox)
        squeezed = band.resize((int(band.size[0] * 0.88), band.size[1]), Image.Resampling.BICUBIC)
        condensed = Image.new("RGBA", (width, height), (0, 0, 0, 0))
        condensed.paste(squeezed, (bbox[0], bbox[1]), squeezed)
        layer = condensed
    layer = layer.rotate(-2.3, resample=Image.Resampling.BICUBIC, center=(680, 1060))
    composed = Image.alpha_composite(im.convert("RGBA"), layer).convert("RGB")
    im.paste(composed)


def stash_unused() -> None:
    unused = [
        "1796013643054_149876523406110304_149876523406110304_f9d3ce55ddc74645df2ab80c2235ce54.jpg",
        "1796013635737_149876523406110304_149876523406110304_9e805874970ad8ee1bd7b9857f4afb6a.jpg",
        "1796015239502_149876523406110304_149876523406110304_3c0165519a7e589c93988d6d20c3202d.jpg",
    ]
    for name in unused:
        stash(name)


def cleanup_public_hashes() -> None:
    keep = {
        "hero-cover.jpg",
        "logo-mtx.png",
        "logo-mtx.jpg",
        "page-banner-home.jpg",
        "service-thong-cong.jpg",
        "service-hut-ham-cau.jpg",
        "work-thong-cong-bep.jpg",
        "work-thong-cong-wc.jpg",
        "work-hut-ham-cau-ong.jpg",
        "work-dao-ong.jpg",
        "work-be-san.jpg",
        "work-hien-truong.jpg",
        "work-be-san-ong-xanh.jpg",
        "work-thong-cong-wc-tran.jpg",
        "work-xe-bon-hong.jpg",
    }
    for path in ROOT.iterdir():
        if path.is_file() and path.name not in keep:
            path.unlink()
            print("removed from public", path.name)


if __name__ == "__main__":
    logo_transparent()
    kitchen = process_kitchen()
    wc = process_wc()
    septic = process_septic_hose()
    dig = process_dig()
    floor = process_floor()
    yard = process_yard()
    floor_hose = process_floor_hose()
    wc_overflow = process_wc_overflow()
    tank_side = process_tank_side()
    stash_unused()
    cleanup_public_hashes()
    print(
        {
            "kitchen": kitchen,
            "wc": wc,
            "septic": septic,
            "dig": dig,
            "floor": floor,
            "yard": yard,
            "floor_hose": floor_hose,
            "wc_overflow": wc_overflow,
            "tank_side": tank_side,
        }
    )

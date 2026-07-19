from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "submission" / "assets" / "screenshots" / "09_reopened_case.png"
WIDTH, HEIGHT = 1440, 900


def font(size: int, bold: bool = False):
    family = "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf"
    try:
        return ImageFont.truetype(family, size)
    except OSError:
        return ImageFont.load_default()


image = Image.new("RGB", (WIDTH, HEIGHT), "#071313")
draw = ImageDraw.Draw(image)
draw.text((110, 92), "DETERMINISTIC SOFTWARE PROOF", fill="#77d6b3", font=font(19, True))
draw.text((110, 145), "New material evidence reopens the case", fill="#eaf7f2", font=font(50, True))

cards = [
    (110, "Prior state", ["safe_to_proceed", "Scoped approval recorded."], "#0d2420", "#2d5a4c"),
    (550, "Trigger", ["New material evidence arrives.", "Earlier scope no longer controls."], "#0d2420", "#2d5a4c"),
    (990, "Required state", ["review_required", "Human validation runs again."], "#2b2413", "#e4b864"),
]
for x, heading, lines, fill, outline in cards:
    draw.rounded_rectangle((x, 300, x + 340, 520), radius=20, fill=fill, outline=outline, width=2)
    draw.text((x + 35, 335), heading, fill="#eaf7f2", font=font(27, True))
    draw.text((x + 35, 400), lines[0], fill="#ffd888" if x == 990 else "#b8d5cc", font=font(20))
    draw.text((x + 35, 445), lines[1], fill="#b8d5cc", font=font(18))
draw.text((480, 380), "→", fill="#77d6b3", font=font(52))
draw.text((920, 380), "→", fill="#77d6b3", font=font(52))

draw.rounded_rectangle((110, 590, 675, 650), radius=9, outline="#e4b864", width=2)
draw.text((135, 608), "TEST PROOF — NOT AN INTERACTIVE P0 CONTROL", fill="#ffd888", font=font(18, True))
draw.text((110, 700), "Verified by tests/rules.test.js. Model output cannot set VERIFIED or SAFE states.", fill="#b8d5cc", font=font(20))

draw.rectangle((0, 824, WIDTH, HEIGHT), fill="#4a3011")
warning = "Reconstructed demo fixture — authentic evidence replacement pending. No authentic physical evidence is claimed."
box = draw.textbbox((0, 0), warning, font=font(20, True))
draw.text(((WIDTH - (box[2] - box[0])) / 2, 850), warning, fill="#ffdda2", font=font(20, True))

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
image.save(OUTPUT, "PNG", optimize=True)
print(f"Rendered {OUTPUT.name}")

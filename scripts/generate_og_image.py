import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# Canvas dimensions: 2x supersampling for ultra-crisp antialiasing
W, H = 2400, 1260

# Palette
BG_DARK = (11, 17, 32)
BG_LIGHT = (15, 23, 42)
SURFACE = (30, 41, 59)
SURFACE_INNER = (15, 23, 42)
BORDER_COLOR = (51, 65, 85)
GOLD = (245, 158, 11)
GOLD_LIGHT = (251, 191, 36)
EMERALD = (16, 185, 129)
CORAL = (239, 68, 68)
SKY = (56, 189, 248)
TEXT_WHITE = (248, 250, 252)
TEXT_MUTED = (148, 163, 184)
TEXT_DARK = (15, 23, 42)

# Create base canvas with smooth gradient
canvas = Image.new("RGBA", (W, H), BG_DARK)
draw = ImageDraw.Draw(canvas)

# Vertical gradient background
for y in range(H):
    factor = y / H
    r = int(BG_DARK[0] * (1 - factor) + BG_LIGHT[0] * factor)
    g = int(BG_DARK[1] * (1 - factor) + BG_LIGHT[1] * factor)
    b = int(BG_DARK[2] * (1 - factor) + BG_LIGHT[2] * factor)
    draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

# Add ambient glowing spheres
glow_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
glow_draw = ImageDraw.Draw(glow_layer)

def draw_radial_glow(d, cx, cy, radius, color, max_alpha=50):
    for r in range(radius, 0, -10):
        alpha = int(max_alpha * (1 - (r / radius) ** 1.5))
        if alpha > 0:
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(color[0], color[1], color[2], alpha))

draw_radial_glow(glow_draw, 400, 300, 700, GOLD, 45)
draw_radial_glow(glow_draw, 1900, 950, 650, EMERALD, 40)
draw_radial_glow(glow_draw, 1700, 250, 500, SKY, 30)

glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(60))
canvas = Image.alpha_composite(canvas, glow_layer)
draw = ImageDraw.Draw(canvas)

# Subtle outer border
draw.rounded_rectangle([20, 20, W - 20, H - 20], radius=40, outline=(51, 65, 85, 180), width=3)

# Fonts
FONT_DIR = "/usr/share/fonts/truetype"
font_badge = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Bold.ttf", 26)
font_brand = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Black.ttf", 64)
font_brand_sub = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Medium.ttf", 26)
font_title = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Black.ttf", 78)
font_title_gold = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Black.ttf", 78)
font_sub = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Regular.ttf", 36)
font_sub_bold = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Bold.ttf", 36)
font_pill = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Bold.ttf", 28)
font_cta = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Black.ttf", 38)
font_stars = ImageFont.truetype(f"{FONT_DIR}/dejavu/DejaVuSans-Bold.ttf", 28)

# Card Fonts
font_card_head = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Black.ttf", 30)
font_gauge_val = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Black.ttf", 28)
font_gauge_lbl = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Bold.ttf", 20)
font_card_char = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Black.ttf", 34)
font_card_role = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Bold.ttf", 24)
font_card_quote = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Bold.ttf", 30)
font_choice_title = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Black.ttf", 28)
font_choice_sub = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Medium.ttf", 22)
font_lesson = ImageFont.truetype(f"{FONT_DIR}/lato/Lato-Bold.ttf", 26)

# ─────────────────────────────────────────────────────────────
# LEFT COLUMN: BRAND & VALUE PROP
# ─────────────────────────────────────────────────────────────
x_left = 120
y_start = 110

# 1. Top Category Badge
badge_text = "LE JEU DE DÉCISIONS COMMERCIALES"
badge_bbox = font_badge.getbbox(badge_text)
badge_w = badge_bbox[2] - badge_bbox[0] + 50
badge_h = 56
draw.rounded_rectangle([x_left, y_start, x_left + badge_w, y_start + badge_h], radius=28, fill=(245, 158, 11, 35), outline=(245, 158, 11, 160), width=2)
# Tiny star icon
draw.text((x_left + 24, y_start + 12), "★", font=font_badge, fill=GOLD_LIGHT)
draw.text((x_left + 52, y_start + 14), badge_text, font=font_badge, fill=GOLD_LIGHT)

# 2. Brand Row (Logo + KaziBoss)
y_brand = y_start + 85
try:
    icon_src = Image.open("public/icons/icon-512.png").convert("RGBA")
    icon_resized = icon_src.resize((100, 100), Image.Resampling.LANCZOS)
    canvas.paste(icon_resized, (x_left, y_brand), icon_resized)
except Exception as e:
    print("Could not load icon:", e)

draw.text((x_left + 120, y_brand + 6), "Kazi", font=font_brand, fill=TEXT_WHITE)
kazi_w = font_brand.getbbox("Kazi")[2] - font_brand.getbbox("Kazi")[0]
draw.text((x_left + 120 + kazi_w, y_brand + 6), "Boss", font=font_brand, fill=GOLD)
draw.text((x_left + 120, y_brand + 68), "Deviens le boss rentable de ton commerce", font=font_brand_sub, fill=TEXT_MUTED)

# 3. Main Hook (Headline)
y_title = y_brand + 130
draw.text((x_left, y_title), "Sauras-tu faire tourner", font=font_title, fill=TEXT_WHITE)
draw.text((x_left, y_title + 90), "ta boutique 30 jours", font=font_title, fill=TEXT_WHITE)
draw.text((x_left, y_title + 180), "sans faire faillite ?", font=font_title_gold, fill=GOLD)

# 4. Description
y_desc = y_title + 290
draw.text((x_left, y_desc), "Tu démarres avec 100 $ en caisse.", font=font_sub_bold, fill=TEXT_WHITE)
draw.text((x_left, y_desc + 48), "Chaque jour, 1 situation concrète · 2 choix.", font=font_sub, fill=TEXT_MUTED)
draw.text((x_left, y_desc + 96), "Vois l'impact immédiat sur ton argent !", font=font_sub_bold, fill=EMERALD)

# 5. Trust Pills
y_pills = y_desc + 175
pills = [
    ("✓ 100% Gratuit", EMERALD),
    ("⚡ Jouable en 1 clic", SKY),
    ("✈️ Hors-ligne", GOLD_LIGHT),
]

px = x_left
for text, color in pills:
    bbox = font_pill.getbbox(text)
    pw = bbox[2] - bbox[0] + 40
    ph = 56
    draw.rounded_rectangle([px, y_pills, px + pw, y_pills + ph], radius=16, fill=(30, 41, 59, 200), outline=(51, 65, 85, 200), width=2)
    draw.text((px + 20, y_pills + 12), text, font=font_pill, fill=color)
    px += pw + 20

# 6. Bottom Domain / CTA
y_cta = y_pills + 90
cta_text = "Jouer maintenant sur kaziboss.com  →"
cta_bbox = font_cta.getbbox(cta_text)
cta_w = cta_bbox[2] - cta_bbox[0] + 60
cta_h = 76
draw.rounded_rectangle([x_left, y_cta, x_left + cta_w, y_cta + cta_h], radius=24, fill=GOLD)
draw.text((x_left + 30, y_cta + 16), cta_text, font=font_cta, fill=TEXT_DARK)

# ─────────────────────────────────────────────────────────────
# RIGHT COLUMN: GAME CARD MOCKUP
# ─────────────────────────────────────────────────────────────
card_x = 1320
card_y = 110
card_w = 960
card_h = 1040

# Outer shadow for card
card_shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
sdraw = ImageDraw.Draw(card_shadow)
sdraw.rounded_rectangle([card_x - 12, card_y - 8, card_x + card_w + 12, card_y + card_h + 16], radius=44, fill=(0, 0, 0, 140))
card_shadow = card_shadow.filter(ImageFilter.GaussianBlur(35))
canvas = Image.alpha_composite(canvas, card_shadow)
draw = ImageDraw.Draw(canvas)

# Main Card Surface
draw.rounded_rectangle([card_x, card_y, card_x + card_w, card_y + card_h], radius=40, fill=SURFACE, outline=(245, 158, 11, 90), width=3)

# Card Header (Top Bar with Day + Gauges)
cy = card_y + 36

# Day indicator
draw.rounded_rectangle([card_x + 36, cy, card_x + 220, cy + 60], radius=18, fill=(15, 23, 42, 220), outline=BORDER_COLOR, width=2)
draw.text((card_x + 56, cy + 14), "JOUR 1 / 30", font=font_card_head, fill=GOLD)

# Gauges on Top
gx = card_x + 240
gauges = [
    ("100 $", "CAISSE", GOLD, (245, 158, 11, 30)),
    ("50", "STOCK", SKY, (56, 189, 248, 30)),
    ("50%", "CLIENTS", EMERALD, (16, 185, 129, 30)),
    ("80%", "ÉNERGIE", CORAL, (239, 68, 68, 30)),
]

for val, lbl, col, bg_col in gauges:
    gw = 158
    gh = 60
    draw.rounded_rectangle([gx, cy, gx + gw, cy + gh], radius=18, fill=bg_col, outline=col, width=2)
    draw.text((gx + 16, cy + 8), val, font=font_gauge_val, fill=TEXT_WHITE)
    draw.text((gx + 16, cy + 34), lbl, font=font_gauge_lbl, fill=col)
    gx += gw + 14

# Character & Sector banner
cy_char = cy + 95
draw.rounded_rectangle([card_x + 36, cy_char, card_x + card_w - 36, cy_char + 120], radius=24, fill=(15, 23, 42, 180), outline=BORDER_COLOR, width=2)

# Character avatar circle
draw.ellipse([card_x + 56, cy_char + 18, card_x + 140, cy_char + 102], fill=(245, 158, 11, 40), outline=GOLD, width=2)
# Draw avatar emoji / label
draw.text((card_x + 72, cy_char + 30), "👵", font=ImageFont.truetype(f"{FONT_DIR}/dejavu/DejaVuSans.ttf", 46), fill=TEXT_WHITE)

# Character text
draw.text((card_x + 160, cy_char + 24), "Maman Sarah", font=font_card_char, fill=TEXT_WHITE)
draw.text((card_x + 160, cy_char + 66), "Cliente fidèle · Dilemme de crédit client", font=font_card_role, fill=TEXT_MUTED)

# Category pill inside char banner
cat_text = "BOUTIQUE DE QUARTIER"
cat_bbox = font_gauge_lbl.getbbox(cat_text)
cat_w = cat_bbox[2] - cat_bbox[0] + 28
draw.rounded_rectangle([card_x + card_w - 56 - cat_w, cy_char + 40, card_x + card_w - 56, cy_char + 80], radius=14, fill=(245, 158, 11, 25), outline=GOLD, width=1)
draw.text((card_x + card_w - 42 - cat_w, cy_char + 50), cat_text, font=font_gauge_lbl, fill=GOLD)

# Dilemma Question Box
cy_q = cy_char + 145
q_h = 230
draw.rounded_rectangle([card_x + 36, cy_q, card_x + card_w - 36, cy_q + q_h], radius=28, fill=(15, 23, 42, 240), outline=(51, 65, 85, 220), width=2)

draw.text((card_x + 64, cy_q + 26), "SITUATION DU JOUR :", font=font_card_head, fill=GOLD)
draw.text((card_x + 64, cy_q + 76), "« Mon fils est malade, donne-moi le sac de riz de 30 $", font=font_card_quote, fill=TEXT_WHITE)
draw.text((card_x + 64, cy_q + 120), "à crédit, je te paie samedi quand mon mari rentre. »", font=font_card_quote, fill=TEXT_WHITE)
draw.text((card_x + 64, cy_q + 175), "Que décides-tu pour ta boutique ?", font=font_card_role, fill=TEXT_MUTED)

# Choice Buttons (A & B)
cy_btn = cy_q + q_h + 24
btn_w = (card_w - 72 - 20) // 2
btn_h = 240

# Choix A (Coral border / alert)
draw.rounded_rectangle([card_x + 36, cy_btn, card_x + 36 + btn_w, cy_btn + btn_h], radius=24, fill=(239, 68, 68, 25), outline=CORAL, width=3)
draw.text((card_x + 60, cy_btn + 22), "CHOIX A", font=font_choice_title, fill=CORAL)
draw.text((card_x + 60, cy_btn + 64), "Accorder le crédit", font=font_card_quote, fill=TEXT_WHITE)
draw.text((card_x + 60, cy_btn + 104), "(30 $ de riz)", font=font_card_quote, fill=TEXT_WHITE)
draw.rounded_rectangle([card_x + 60, cy_btn + 160, card_x + 36 + btn_w - 24, cy_btn + 214], radius=14, fill=(15, 23, 42, 180))
draw.text((card_x + 74, cy_btn + 174), "❌ Risque de trou de caisse", font=font_choice_sub, fill=CORAL)

# Choix B (Emerald / Gold border / safe)
bx = card_x + 36 + btn_w + 20
draw.rounded_rectangle([bx, cy_btn, bx + btn_w, cy_btn + btn_h], radius=24, fill=(16, 185, 129, 30), outline=EMERALD, width=3)
draw.text((bx + 24, cy_btn + 22), "CHOIX B", font=font_choice_title, fill=EMERALD)
draw.text((bx + 24, cy_btn + 64), "Refuser poliment", font=font_card_quote, fill=TEXT_WHITE)
draw.text((bx + 24, cy_btn + 104), "& proposer 1 kg cash", font=font_card_quote, fill=TEXT_WHITE)
draw.rounded_rectangle([bx + 24, cy_btn + 160, bx + btn_w - 24, cy_btn + 214], radius=14, fill=(15, 23, 42, 180))
draw.text((bx + 38, cy_btn + 174), "✅ Caisse saine & cliente servie", font=font_choice_sub, fill=EMERALD)

# Bottom Field Lesson Banner
cy_lesson = cy_btn + btn_h + 20
draw.rounded_rectangle([card_x + 36, cy_lesson, card_x + card_w - 36, cy_lesson + 90], radius=22, fill=(245, 158, 11, 25), outline=(245, 158, 11, 150), width=2)
draw.text((card_x + 60, cy_lesson + 16), "💡 LEÇON TERRAIN DU BOSSEUR :", font=font_card_head, fill=GOLD)
draw.text((card_x + 60, cy_lesson + 50), "Ne vide jamais ta trésorerie pour un crédit informel sans acompte !", font=font_lesson, fill=TEXT_WHITE)

# ─────────────────────────────────────────────────────────────
# DOWNSAMPLE TO 1200x630 (SUPERSAMPLING ANTIALIASING)
# ─────────────────────────────────────────────────────────────
final_img = canvas.resize((1200, 630), Image.Resampling.LANCZOS)
final_img.convert("RGB").save("public/og-image.png", "PNG", optimize=True)
print("Saved public/og-image.png (1200x630)")

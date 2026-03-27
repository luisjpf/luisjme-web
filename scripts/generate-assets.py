#!/usr/bin/env python3
"""Generate favicon and OG image from the portrait photo."""

from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
PORTRAIT = os.path.join(PUBLIC, "luis-portrait.jpg")

# Site colors
BG = (15, 15, 26)        # #0f0f1a
SURFACE = (30, 30, 46)   # #1e1e2e
TEXT = (226, 232, 240)    # #e2e8f0
CYAN = (6, 182, 212)     # #06b6d4
VIOLET = (139, 92, 246)  # #8b5cf6


def circular_crop(img, size):
    """Crop image to a circle at the given size."""
    # Center-crop to square (focus on upper portion for face)
    w, h = img.size
    sq = min(w, h)
    # Offset upward to capture face better
    top = max(0, int(h * 0.05))
    left = (w - sq) // 2
    box = (left, top, left + sq, top + sq)
    cropped = img.crop(box).resize((size, size), Image.LANCZOS)

    # Create circular mask
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, size - 1, size - 1), fill=255)

    result = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    result.paste(cropped, (0, 0), mask)
    return result, mask


def generate_favicons(portrait):
    """Generate favicon PNGs at multiple sizes."""
    sizes = {
        "favicon-32.png": 32,
        "favicon-192.png": 192,
        "apple-touch-icon.png": 180,
    }
    for filename, size in sizes.items():
        # Create circular portrait on dark background
        circle, mask = circular_crop(portrait, size)

        # Add a subtle border ring
        canvas = Image.new("RGBA", (size, size), (*BG, 255))
        canvas.paste(circle, (0, 0), mask)

        # Draw subtle ring
        draw = ImageDraw.Draw(canvas)
        ring_width = max(1, size // 32)
        for i in range(ring_width):
            alpha = int(180 * (1 - i / ring_width))
            draw.ellipse(
                (i, i, size - 1 - i, size - 1 - i),
                outline=(*CYAN, alpha),
            )

        path = os.path.join(PUBLIC, filename)
        canvas.save(path)
        print(f"  Created {filename} ({size}x{size})")

    # Generate ICO from 32px
    ico_src = Image.open(os.path.join(PUBLIC, "favicon-32.png"))
    ico_16 = ico_src.resize((16, 16), Image.LANCZOS)
    ico_src.save(
        os.path.join(PUBLIC, "favicon.ico"),
        format="ICO",
        sizes=[(16, 16), (32, 32)],
        append_images=[ico_16],
    )
    print("  Created favicon.ico (16+32)")


def generate_og_image(portrait):
    """Generate a 1200x630 OG image for social sharing."""
    W, H = 1200, 630
    canvas = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(canvas)

    # Subtle gradient overlay on left side
    for x in range(W):
        # Horizontal gradient: slight violet tint on left fading out
        t = x / W
        r = int(BG[0] + (VIOLET[0] - BG[0]) * 0.08 * (1 - t))
        g = int(BG[1] + (VIOLET[1] - BG[1]) * 0.08 * (1 - t))
        b = int(BG[2] + (VIOLET[2] - BG[2]) * 0.08 * (1 - t))
        draw.line([(x, 0), (x, H)], fill=(r, g, b))

    # Place portrait on the right side
    portrait_h = H - 40
    portrait_w = int(portrait_h * portrait.width / portrait.height)
    resized = portrait.resize((portrait_w, portrait_h), Image.LANCZOS)

    # Create a soft fade mask for the portrait (fade on left edge)
    fade_mask = Image.new("L", (portrait_w, portrait_h), 255)
    fade_draw = ImageDraw.Draw(fade_mask)
    fade_zone = portrait_w // 3
    for x in range(fade_zone):
        alpha = int(255 * (x / fade_zone))
        fade_draw.line([(x, 0), (x, portrait_h)], fill=alpha)

    portrait_x = W - portrait_w - 20
    portrait_y = (H - portrait_h) // 2
    canvas.paste(resized, (portrait_x, portrait_y), fade_mask)

    # Add a subtle accent line on the left
    line_x = 60
    line_top = 140
    line_bottom = H - 140
    for y in range(line_top, line_bottom):
        t = (y - line_top) / (line_bottom - line_top)
        r = int(CYAN[0] * (1 - t) + VIOLET[0] * t)
        g = int(CYAN[1] * (1 - t) + VIOLET[1] * t)
        b = int(CYAN[2] * (1 - t) + VIOLET[2] * t)
        draw.line([(line_x, y), (line_x + 3, y)], fill=(r, g, b))

    # Text - try to use Inter or fall back to default
    try:
        font_name = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 52)
        font_title = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 26)
        font_url = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 20)
    except OSError:
        font_name = ImageFont.load_default()
        font_title = ImageFont.load_default()
        font_url = ImageFont.load_default()

    text_x = 90
    # Name
    draw.text((text_x, 180), "Luis J", fill=TEXT, font=font_name)
    draw.text((text_x, 240), "Palomo Fleming", fill=TEXT, font=font_name)

    # Title with cyan accent
    draw.text((text_x, 330), "CTO & Engineering Leader", fill=CYAN, font=font_title)

    # Subtitle
    draw.text(
        (text_x, 375),
        "15+ years building teams that ship",
        fill=(148, 163, 184),  # slate-400
        font=font_title,
    )
    draw.text(
        (text_x, 410),
        "great software",
        fill=(148, 163, 184),
        font=font_title,
    )

    # URL at bottom
    draw.text((text_x, H - 80), "luisj.me", fill=(*VIOLET, ), font=font_url)

    canvas.save(os.path.join(PUBLIC, "og-image.jpg"), quality=90)
    print("  Created og-image.jpg (1200x630)")


def main():
    portrait = Image.open(PORTRAIT)
    print("Generating favicons...")
    generate_favicons(portrait)
    print("Generating OG image...")
    generate_og_image(portrait)
    print("Done!")


if __name__ == "__main__":
    main()

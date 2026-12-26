from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import argparse


def load_font(size, bold=False):
    names = ["arialbd.ttf", "Arial Bold.ttf"] if bold else ["arial.ttf", "Arial.ttf"]
    for name in names:
        path = Path("C:/Windows/Fonts") / name
        if path.exists():
            return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


def rounded(draw, box, fill, radius=12, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def line_placeholder(draw, x, y, width, color, height=7):
    rounded(draw, (x, y, x + width, y + height), color, radius=height // 2)


def make_dashboard(width, height, theme, output):
    if theme == "dark":
        bg, panel, line, ink, accent, side = "#101216", "#191c21", "#292d34", "#dce3ec", "#6e9bff", "#0b0d10"
    elif theme == "violet":
        bg, panel, line, ink, accent, side = "#f2f2f8", "#ffffff", "#dfe1eb", "#293041", "#7667d9", "#1e2540"
    else:
        bg, panel, line, ink, accent, side = "#f1f5fa", "#ffffff", "#dce4ee", "#26364a", "#2879d0", "#172c48"

    image = Image.new("RGB", (width, height), bg)
    draw = ImageDraw.Draw(image)
    sidebar = max(0, int(width * 0.16))
    top = max(48, int(height * 0.075))
    draw.rectangle((0, 0, sidebar, height), fill=side)
    for i, fraction in enumerate((0.075, 0.135, 0.2, 0.265, 0.33, 0.395, 0.46)):
        y = int(height * fraction)
        if i == 0:
            rounded(draw, (int(sidebar * 0.08), y, int(sidebar * 0.82), y + max(10, height * 0.018)), accent, 6)
        else:
            line_placeholder(draw, int(sidebar * 0.12), y, int(sidebar * (0.34 + (i % 3) * 0.12)), "#8d9aae", max(4, int(height * 0.008)))
    draw.rectangle((sidebar, 0, width, top), fill=panel)
    draw.line((sidebar, top, width, top), fill=line, width=2)
    margin = max(22, int(width * 0.035))
    content_left = sidebar + margin
    content_right = width - margin
    content_width = content_right - content_left
    title_font = load_font(max(13, int(height * 0.025)), True)
    small_font = load_font(max(10, int(height * 0.014)))
    draw.text((content_left, top + int(height * 0.025)), "Dashboard overview", font=title_font, fill=ink)
    draw.text((content_left, top + int(height * 0.06)), "Sanitized interface preview", font=small_font, fill=accent)

    card_y = top + int(height * 0.105)
    card_h = max(52, int(height * 0.125))
    gaps = max(8, int(width * 0.012))
    card_count = 4 if width < 1400 else 4
    card_w = (content_width - gaps * (card_count - 1)) // card_count
    for i in range(card_count):
        x = content_left + i * (card_w + gaps)
        rounded(draw, (x, card_y, x + card_w, card_y + card_h), panel, 10, line, 1)
        line_placeholder(draw, x + 14, card_y + 15, int(card_w * 0.45), accent, 5)
        line_placeholder(draw, x + 14, card_y + 31, int(card_w * 0.62), line, 7)
        line_placeholder(draw, x + 14, card_y + 46, int(card_w * 0.35), line, 5)

    gap = max(12, int(width * 0.018))
    panel_y = card_y + card_h + gap
    panel_h = max(120, int(height * 0.38))
    left_w = int(content_width * 0.59)
    for x, w in ((content_left, left_w), (content_left + left_w + gap, content_width - left_w - gap)):
        rounded(draw, (x, panel_y, x + w, panel_y + panel_h), panel, 12, line, 1)
        line_placeholder(draw, x + 16, panel_y + 16, int(w * 0.34), ink, 6)
        line_placeholder(draw, x + 16, panel_y + 31, int(w * 0.47), line, 5)
        if x == content_left:
            points = []
            chart_left, chart_top = x + 20, panel_y + int(panel_h * 0.4)
            chart_w, chart_h = w - 40, int(panel_h * 0.45)
            for step in range(8):
                px = chart_left + step * chart_w // 7
                py = chart_top + chart_h - int(chart_h * (0.25 + ((step * 3) % 7) / 10))
                points.append((px, py))
            draw.line(points, fill=accent, width=max(2, int(height * 0.004)))
            for px, py in points:
                draw.ellipse((px - 3, py - 3, px + 3, py + 3), fill=accent)
        else:
            cx, cy = x + w // 2, panel_y + int(panel_h * 0.62)
            radius = max(28, min(w, panel_h) // 5)
            draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), outline=accent, width=max(4, int(height * 0.012)))
            draw.ellipse((cx - radius // 2, cy - radius // 2, cx + radius // 2, cy + radius // 2), fill=panel, outline=line, width=2)

    list_y = panel_y + panel_h + gap
    list_h = max(62, height - list_y - max(14, int(height * 0.04)))
    rounded(draw, (content_left, list_y, content_right, list_y + list_h), panel, 12, line, 1)
    for i in range(4):
        y = list_y + 18 + i * max(16, (list_h - 24) // 4)
        line_placeholder(draw, content_left + 16, y, max(28, int(content_width * (0.18 + (i % 2) * 0.08))), accent if i == 0 else line, max(4, int(height * 0.007)))
        line_placeholder(draw, content_left + int(content_width * 0.4), y, max(28, int(content_width * 0.24)), line, max(4, int(height * 0.007)))

    label_w, label_h = min(int(width * 0.42), 390), max(38, int(height * 0.075))
    label_x, label_y = sidebar + (width - sidebar - label_w) // 2, int(height * 0.48)
    rounded(draw, (label_x, label_y, label_x + label_w, label_y + label_h), "#ffffff", 10, "#cf3b3b", 2)
    label_font = load_font(max(12, int(height * 0.022)), True)
    label = "DATA AND IDENTIFIERS REMOVED"
    bounds = draw.textbbox((0, 0), label, font=label_font)
    draw.text((label_x + (label_w - (bounds[2] - bounds[0])) / 2, label_y + (label_h - (bounds[3] - bounds[1])) / 2 - bounds[1]), label, font=label_font, fill="#9d2028")
    image.save(output, "WEBP", quality=88, method=6)


def redact_ascend(source, output, mobile=False):
    image = Image.open(source).convert("RGB")
    draw = ImageDraw.Draw(image)
    width, height = image.size
    font = load_font(max(10, int(width * 0.012)), True)
    if mobile:
        # Covers the private account handle in the header and the named sample item.
        rounded(draw, (int(width * .44), int(height * .004), int(width * .82), int(height * .025)), "#113640", 4)
        rounded(draw, (int(width * .12), int(height * .32), int(width * .79), int(height * .35)), "#ffffff", 6, "#b6cbd0", 1)
        draw.text((int(width * .18), int(height * .326)), "SAMPLE ENTRY REDACTED", font=font, fill="#37646a")
    else:
        # Covers the private account handle in the footer and the named sample item.
        rounded(draw, (int(width * .008), int(height * .875), int(width * .115), int(height * .91)), "#123641", 5)
        rounded(draw, (int(width * .245), int(height * .292), int(width * .47), int(height * .327)), "#ffffff", 6, "#c8d6d9", 1)
        draw.text((int(width * .26), int(height * .3)), "SAMPLE ENTRY REDACTED", font=font, fill="#37646a")
    image.save(output, "PNG", optimize=True)
    image.save(output.with_suffix(".webp"), "WEBP", quality=82, method=6)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--source-dir", required=True, type=Path)
    parser.add_argument("--assets-dir", required=True, type=Path)
    args = parser.parse_args()
    assets = args.assets_dir
    make_dashboard(1280, 853, "blue", assets / "blueshore-dashboard-redacted.webp")
    make_dashboard(1280, 610, "violet", assets / "helios-dashboard-redacted.webp")
    make_dashboard(1280, 624, "blue", assets / "economic-intelligence-dashboard-redacted.webp")
    make_dashboard(1776, 972, "dark", assets / "cloudpulse-dashboard-redacted.webp")
    redact_ascend(args.source_dir / "ASCEND-desktop-view.png", assets / "ascend-desktop-redacted.png")
    redact_ascend(args.source_dir / "ASCEND-mobile-view.png", assets / "ascend-mobile-redacted.png", mobile=True)


if __name__ == "__main__":
    main()

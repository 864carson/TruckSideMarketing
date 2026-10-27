"""Carson Labs palette, fonts and the Office theme built from them.

Shared by build-theme.py and build-office.py. The colors are the ones in
../README.md; nothing here may add a color the README doesn't list.
"""
import re
import zipfile
from pathlib import Path

import docx

ROOT = Path(__file__).resolve().parent.parent

# Brand colors (README "Colors"). No orange: orange belongs to DrainBid.
SLATE = "1C242B"        # Dark Slate: text, plates, dark bands
NIGHT = "121826"        # Night Slate: deepest band, section slides
OFF_WHITE = "F4F6F8"    # Off-White: page tint, text on dark
PURPLE = "4C1D95"       # Deep Purple: the one accent, links
LAVENDER = "EDE9FE"     # Lavender: rule on dark plates, soft fills on light
STEEL = "5B6470"        # Steel 500: secondary text on light
STEEL_LIGHT = "9AA4AF"  # Steel 300: secondary text on dark, never on white
STEEL_LINE = "D5DAE0"   # Steel 200: hairlines and borders
STEEL_DARK = "3A4550"   # Steel 700: secondary fills, chart series
WHITE = "FFFFFF"

DISPLAY_FONT = "Barlow Condensed"  # headlines, always Bold
BODY_FONT = "Inter"

COMPANY = "Carson Labs"
LEGAL_NAME = "Carson Labs, LLC"

# Office theme slots. Charts take accent1..6 in order, so the first four are
# the ones that read clearly on white; the pale ones come last.
THEME_COLORS = {
    "dk1": SLATE,
    "lt1": WHITE,
    "dk2": NIGHT,
    "lt2": OFF_WHITE,
    "accent1": PURPLE,
    "accent2": STEEL,
    "accent3": STEEL_LIGHT,
    "accent4": STEEL_DARK,
    "accent5": STEEL_LINE,
    "accent6": LAVENDER,
    "hlink": PURPLE,
    "folHlink": STEEL,
}

A_NS = "http://schemas.openxmlformats.org/drawingml/2006/main"


def contrast(fg, bg):
    def lum(hex_):
        out = []
        for i in (0, 2, 4):
            c = int(hex_[i:i + 2], 16) / 255
            out.append(c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4)
        return 0.2126 * out[0] + 0.7152 * out[1] + 0.0722 * out[2]

    a, b = sorted((lum(fg), lum(bg)), reverse=True)
    return (a + 0.05) / (b + 0.05)


# Every text/background pairing the templates use, checked for WCAG AA.
TEXT_PAIRS = [
    (SLATE, WHITE), (SLATE, OFF_WHITE), (STEEL, WHITE), (STEEL, OFF_WHITE),
    (PURPLE, WHITE), (PURPLE, LAVENDER), (OFF_WHITE, SLATE), (OFF_WHITE, NIGHT),
    (STEEL_LIGHT, SLATE), (STEEL_LIGHT, NIGHT), (LAVENDER, SLATE), (WHITE, PURPLE),
]


def check_contrast():
    for fg, bg in TEXT_PAIRS:
        ratio = contrast(fg, bg)
        assert ratio >= 4.5, f"#{fg} on #{bg} is {ratio:.2f}:1, below AA"


def clr_scheme_xml(ns_decl=False):
    xmlns = f' xmlns:a="{A_NS}"' if ns_decl else ""
    slots = "".join(
        f'<a:{k}><a:sysClr val="{"windowText" if k == "dk1" else "window"}" lastClr="{v}"/></a:{k}>'
        if k in ("dk1", "lt1") else f'<a:{k}><a:srgbClr val="{v}"/></a:{k}>'
        for k, v in THEME_COLORS.items()
    )
    return f'<a:clrScheme{xmlns} name="{COMPANY}">{slots}</a:clrScheme>'


def font_scheme_xml(ns_decl=False):
    xmlns = f' xmlns:a="{A_NS}"' if ns_decl else ""

    def font(tag, face):
        return f'<a:{tag}><a:latin typeface="{face}"/><a:ea typeface=""/><a:cs typeface=""/></a:{tag}>'

    return (f'<a:fontScheme{xmlns} name="{COMPANY}">'
            f'{font("majorFont", DISPLAY_FONT)}{font("minorFont", BODY_FONT)}</a:fontScheme>')


def theme_xml():
    """A complete theme1.xml: python-docx's stock theme (for its valid format
    scheme) with the Carson Labs colors and fonts swapped in."""
    template = Path(docx.__file__).parent / "templates" / "default.docx"
    with zipfile.ZipFile(template) as z:
        xml = z.read("word/theme/theme1.xml").decode("utf8")
    xml = re.sub(r'<a:theme ([^>]*?)name="[^"]*"', rf'<a:theme \1name="{COMPANY}"', xml, count=1)
    xml = re.sub(r"<a:clrScheme .*?</a:clrScheme>", clr_scheme_xml(), xml, count=1, flags=re.S)
    xml = re.sub(r"<a:fontScheme .*?</a:fontScheme>", font_scheme_xml(), xml, count=1, flags=re.S)
    assert f'name="{COMPANY}"' in xml and PURPLE in xml and DISPLAY_FONT in xml
    return xml.encode("utf8")

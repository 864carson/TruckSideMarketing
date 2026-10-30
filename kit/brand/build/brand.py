"""TruckSide and Carson Labs: colors, fonts, files and the Office theme built
from them. Shared by build-theme.py and build-office.py.

Colors come from the TruckSide style guide (kit/style-guide, "Color system")
and kit/brand/carson-labs/README.md; nothing here may add a color those
don't list.
"""
import re
import zipfile
from dataclasses import dataclass
from pathlib import Path

import docx

BRAND_DIR = Path(__file__).resolve().parent.parent
KIT = BRAND_DIR.parent

# Neutrals both brands share. TruckSide's palette.ts calls them Slate 100-600;
# the Carson Labs README calls the same values Steel.
SLATE = "1C242B"        # Dark Slate: text, chrome, dark bands
NIGHT = "121826"        # Night Slate: deepest band, section slides
OFF_WHITE = "F4F6F8"    # Off-White: page tint, text on dark
WHITE = "FFFFFF"
SLATE_100 = "E9ECEF"    # raised surfaces, TruckSide input cells
STEEL_LINE = "D5DAE0"   # Slate/Steel 200: hairlines and borders
STEEL_LIGHT = "9AA4AF"  # Slate/Steel 300: secondary text on dark, never on white
STEEL = "5B6470"        # Slate/Steel 500: secondary text on light
STEEL_DARK = "3A4550"   # Slate 600 / Steel 700

# Carson Labs accents. No orange (TruckSide's), and no Deep Purple, so the
# parent brand doesn't read as a darker TruckSide.
STEEL_BLUE = "1E5A8A"   # the one accent: rules, links, table headers, icon plate
DEEP_STEEL = "17324D"   # dark 2: deep fills, fourth chart series, icon rivets
STEEL_TINT = "DCEBF7"   # pale blue: input cells, section slides, rule on the icon plate

# TruckSide accents.
PURPLE = "4C1D95"       # Deep Purple: quiet states, second chart series
ORANGE = "FF8200"       # UT Orange: action color; never text on white, never a big fill
ORANGE_TEXT = "9A4A00"  # orange you can read on light backgrounds: links
MINT_TEXT = "14532D"    # good / above target
DANGER = "B42318"       # below target / failed

DISPLAY_FONT = "Barlow Condensed"  # headlines, always Bold
BODY_FONT = "Inter"
A_NS = "http://schemas.openxmlformats.org/drawingml/2006/main"


@dataclass(frozen=True)
class Brand:
    name: str               # "TruckSide"; also the theme name
    key: str                # file prefix: TruckSide-Letterhead.dotx
    style_prefix: str       # Excel cell styles: "DB Input"
    root: Path              # has logo/ and mark/; theme/, office/, previews/ are written here
    legal_line: str         # footer fine print
    signature_org: str      # "[Title], <org>" under a letter's signature
    logo_light: str         # full logo for white pages
    logo_dark: str          # full logo for dark title slides
    mark_light: str         # small mark on light pages
    mark_dark: str          # small mark on dark slides
    rule: str               # accent rule on light pages: letterhead, report cover, slide titles
    rule_pt: float          # letterhead rule weight
    rule_on_dark: str       # accent rule on dark slides
    accent_text: str        # Heading 3 and quote text
    quote_bar: str | None   # left bar on the Quote style
    table_head: str         # table header fill (Word, Excel)
    table_head_text: str
    input_fill: str         # Excel input cells
    input_text: str
    money_format: str       # Excel number format for amounts
    slide_bg: str           # content slide background
    slide_title_on_dark: str
    slide_body_pt: tuple    # body text by level, title slide excepted
    slide_title_pt: int
    slide_table_pt: int
    slide_chart_pt: int
    theme_colors: dict      # Office theme slots; charts take accent1..6 in order
    text_pairs: tuple       # every text/background pairing the templates use
    palette: tuple          # (name, hex, use) for the workbook's Read me sheet
    color_rule: str         # last line of the Read me palette
    title_slide_bg: str = SLATE   # title and closing slides; a light color gives light slides
    section_bg: str = NIGHT       # section header slides

    def path(self, rel):
        return self.root / rel

    @property
    def theme_file(self):
        return f"{self.name}.thmx"


CARSON_LABS = Brand(
    name="Carson Labs",
    key="CarsonLabs",
    style_prefix="CL",
    root=BRAND_DIR / "carson-labs",
    legal_line="Carson Labs, LLC",
    signature_org="Carson Labs",
    logo_light="logo/carsonlabs-logo-horizontal-light-2400w.png",
    logo_dark="logo/carsonlabs-logo-dark-2400w.png",
    mark_light="mark/carsonlabs-mark-small-512.png",
    mark_dark="mark/carsonlabs-mark-dark-512.png",
    rule=STEEL_BLUE,
    rule_pt=3,
    rule_on_dark=STEEL_TINT,
    accent_text=STEEL_BLUE,
    quote_bar=None,
    table_head=STEEL_BLUE,
    table_head_text=WHITE,
    input_fill=STEEL_TINT,
    input_text=STEEL_BLUE,
    money_format='#,##0.00;(#,##0.00);"-"',
    slide_bg=WHITE,
    slide_title_on_dark=WHITE,
    slide_body_pt=(20, 18, 16, 14, 14, 14, 14, 14, 14),
    slide_title_pt=36,
    slide_table_pt=16,
    slide_chart_pt=12,
    theme_colors={
        "dk1": SLATE, "lt1": WHITE, "dk2": DEEP_STEEL, "lt2": OFF_WHITE,
        "accent1": STEEL_BLUE, "accent2": STEEL, "accent3": STEEL_LIGHT,
        "accent4": DEEP_STEEL, "accent5": STEEL_LINE, "accent6": STEEL_TINT,
        "hlink": STEEL_BLUE, "folHlink": STEEL,
    },
    text_pairs=(
        (SLATE, WHITE), (SLATE, OFF_WHITE), (SLATE, STEEL_TINT), (STEEL, WHITE), (STEEL, OFF_WHITE),
        (STEEL, STEEL_TINT), (STEEL_BLUE, WHITE), (STEEL_BLUE, OFF_WHITE), (STEEL_BLUE, STEEL_TINT),
        (WHITE, STEEL_BLUE), (OFF_WHITE, STEEL_BLUE),
    ),
    palette=(
        ("Steel Blue", STEEL_BLUE, "The one accent: rules, links, table headers, first chart series, icons"),
        ("Deep Steel", DEEP_STEEL, "Deep fills; fourth chart series"),
        ("Pale Blue", STEEL_TINT, "Input cells, section slides, soft fills"),
        ("Dark Slate", SLATE, "Text; the letters on the logo plate"),
        ("Off-White", OFF_WHITE, "The logo plate; page tint"),
        ("Steel 500", STEEL, "Secondary text; second chart series"),
        ("Steel 300", STEEL_LIGHT, "Third chart series; rivets; never text on white"),
        ("Steel 200", STEEL_LINE, "Hairlines, borders, the plate's outline"),
    ),
    color_rule="No orange (TruckSide's) and no Deep Purple: the parent brand stays steel and blue.",
    title_slide_bg=WHITE,
    section_bg=STEEL_TINT,
)

TRUCKSIDE = Brand(
    name="TruckSide",
    key="TruckSide",
    style_prefix="DB",
    root=BRAND_DIR,
    legal_line="TruckSide is a product of Carson Labs, LLC",
    signature_org="TruckSide",
    logo_light="logo/truckside-logo-light-2400w.png",
    logo_dark="logo/truckside-logo-dark-2400w.png",
    mark_light="mark/truckside-mark-light-512.png",
    mark_dark="mark/truckside-mark-dark-512.png",
    # Style guide "Letterhead": a 4 pt UT Orange rule. Orange stays a thin accent,
    # never a fill or text on white.
    rule=ORANGE,
    rule_pt=4,
    rule_on_dark=ORANGE,
    accent_text=SLATE,
    quote_bar=ORANGE,
    # Tables and inputs use the product's chrome and raised-surface roles.
    table_head=SLATE,
    table_head_text=OFF_WHITE,
    input_fill=SLATE_100,
    input_text=SLATE,
    money_format='"$"#,##0.00;("$"#,##0.00);"-"',
    # "Dark Slate title slides with the dark logo, Off-White content slides, at least 28 pt text."
    slide_bg=OFF_WHITE,
    slide_title_on_dark=OFF_WHITE,
    slide_body_pt=(28, 28, 28, 28, 28, 28, 28, 28, 28),
    slide_title_pt=40,
    slide_table_pt=24,
    slide_chart_pt=18,
    # Style guide "Chart colors": Dark Slate first, Deep Purple second, Slate 300
    # third; UT Orange is the highlight, applied by hand to the one thing to act on.
    theme_colors={
        "dk1": SLATE, "lt1": WHITE, "dk2": NIGHT, "lt2": OFF_WHITE,
        "accent1": SLATE, "accent2": PURPLE, "accent3": STEEL_LIGHT,
        "accent4": ORANGE, "accent5": MINT_TEXT, "accent6": DANGER,
        "hlink": ORANGE_TEXT, "folHlink": STEEL,
    },
    text_pairs=(
        (SLATE, WHITE), (SLATE, OFF_WHITE), (SLATE, SLATE_100), (STEEL, WHITE), (STEEL, OFF_WHITE),
        (ORANGE_TEXT, WHITE), (OFF_WHITE, SLATE), (OFF_WHITE, NIGHT), (STEEL_LIGHT, SLATE),
        (STEEL_LIGHT, NIGHT),
    ),
    palette=(
        ("UT Orange", ORANGE, "The action color: one accent rule or highlight, at most 10% of a page"),
        ("Orange Text", ORANGE_TEXT, "Orange you can read on white: links"),
        ("Dark Slate", SLATE, "Text, table headers, title slides, first chart series"),
        ("Night Slate", NIGHT, "Section slides"),
        ("Deep Purple", PURPLE, "Second chart series; quiet states"),
        ("Slate 300", STEEL_LIGHT, "Third chart series; secondary text on dark only"),
        ("Slate 500", STEEL, "Secondary text"),
        ("Slate 200", STEEL_LINE, "Hairlines and gridlines"),
        ("Slate 100", SLATE_100, "Input cells"),
        ("Off-White", OFF_WHITE, "Page tint, content slides; text on dark"),
        ("Mint Text", MINT_TEXT, "Good / above target"),
        ("Danger", DANGER, "Below target / failed"),
    ),
    color_rule="Never set UT Orange text on white, and never use orange for errors (that's Danger red).",
)

BRANDS = {"truckside": TRUCKSIDE, "carsonlabs": CARSON_LABS}


def contrast(fg, bg):
    def lum(hex_):
        out = []
        for i in (0, 2, 4):
            c = int(hex_[i:i + 2], 16) / 255
            out.append(c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4)
        return 0.2126 * out[0] + 0.7152 * out[1] + 0.0722 * out[2]

    a, b = sorted((lum(fg), lum(bg)), reverse=True)
    return (a + 0.05) / (b + 0.05)


def is_dark(color):
    """True when white text reads on it, so the slide flips to light text."""
    return contrast(WHITE, color) >= 4.5


def check_contrast(brand):
    for fg, bg in brand.text_pairs:
        ratio = contrast(fg, bg)
        assert ratio >= 4.5, f"{brand.name}: #{fg} on #{bg} is {ratio:.2f}:1, below AA"


def clr_scheme_xml(brand, ns_decl=False):
    xmlns = f' xmlns:a="{A_NS}"' if ns_decl else ""
    slots = "".join(
        f'<a:{k}><a:sysClr val="{"windowText" if k == "dk1" else "window"}" lastClr="{v}"/></a:{k}>'
        if k in ("dk1", "lt1") else f'<a:{k}><a:srgbClr val="{v}"/></a:{k}>'
        for k, v in brand.theme_colors.items()
    )
    return f'<a:clrScheme{xmlns} name="{brand.name}">{slots}</a:clrScheme>'


def font_scheme_xml(brand, ns_decl=False):
    xmlns = f' xmlns:a="{A_NS}"' if ns_decl else ""

    def font(tag, face):
        return f'<a:{tag}><a:latin typeface="{face}"/><a:ea typeface=""/><a:cs typeface=""/></a:{tag}>'

    return (f'<a:fontScheme{xmlns} name="{brand.name}">'
            f'{font("majorFont", DISPLAY_FONT)}{font("minorFont", BODY_FONT)}</a:fontScheme>')


def theme_xml(brand):
    """A complete theme1.xml: python-docx's stock theme (for its valid format
    scheme) with the brand's colors and fonts swapped in."""
    template = Path(docx.__file__).parent / "templates" / "default.docx"
    with zipfile.ZipFile(template) as z:
        xml = z.read("word/theme/theme1.xml").decode("utf8")
    xml = re.sub(r'<a:theme ([^>]*?)name="[^"]*"', rf'<a:theme \1name="{brand.name}"', xml, count=1)
    xml = re.sub(r"<a:clrScheme .*?</a:clrScheme>", clr_scheme_xml(brand), xml, count=1, flags=re.S)
    xml = re.sub(r"<a:fontScheme .*?</a:fontScheme>", font_scheme_xml(brand), xml, count=1, flags=re.S)
    assert f'name="{brand.name}"' in xml and brand.theme_colors["accent1"] in xml and DISPLAY_FONT in xml
    return xml.encode("utf8")


def selected(argv):
    """Brands named on the command line (truckside, carsonlabs), or both."""
    names = argv[1:] or list(BRANDS)
    return [BRANDS[n] for n in names]

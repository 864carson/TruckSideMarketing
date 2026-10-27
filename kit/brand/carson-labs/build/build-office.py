"""Writes ../office: Word letterhead and report (.dotx), PowerPoint (.potx) and
Excel (.xltx) templates, all on the Carson Labs theme.

    python3 kit/brand/carson-labs/build/build-office.py

Needs python-docx, python-pptx and openpyxl (with Pillow).
"""
import io
import re
import zipfile

import docx
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_LINE_SPACING, WD_TAB_ALIGNMENT
from docx.oxml import parse_xml as docx_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor
import openpyxl.workbook.workbook as xl_workbook
from openpyxl import Workbook
from openpyxl.drawing.image import Image as XlImage
from openpyxl.styles import Alignment, Border, Font, NamedStyle, PatternFill, Side
from openpyxl.worksheet.table import Table, TableFormula, TableStyleInfo
from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor as PRGB
from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION
from pptx.oxml import parse_xml as pptx_xml
from pptx.util import Emu, Inches as PIn, Pt as PPt

import brand as b

OUT = b.ROOT / "office"
LOGO_LIGHT = b.ROOT / "logo/carsonlabs-logo-horizontal-light-2400w.png"
LOGO_STACKED_DARK = b.ROOT / "logo/carsonlabs-logo-dark-2400w.png"
MARK_SMALL = b.ROOT / "mark/carsonlabs-mark-small-512.png"

MAIN_TYPES = {
    "word/document.xml": ("wordprocessingml.document.main", "wordprocessingml.template.main"),
    "ppt/presentation.xml": ("presentationml.presentation.main", "presentationml.template.main"),
}


def finish_package(data, path):
    """Swap in the Carson Labs theme, switch the main part to its template
    content type, and drop the library's stock thumbnail."""
    src = zipfile.ZipFile(io.BytesIO(data))
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as out:
        for item in src.infolist():
            name = item.filename
            if name == "docProps/thumbnail.jpeg":
                continue
            body = src.read(name)
            if re.fullmatch(r"(word|ppt|xl)/theme/theme\d+\.xml", name):
                body = b.theme_xml()
            elif name == "[Content_Types].xml":
                text = body.decode("utf8")
                for old, new in MAIN_TYPES.values():
                    text = text.replace(old, new)
                body = text.encode("utf8")
            elif name == "word/settings.xml":
                # python-docx's stock settings omit the zoom percent the schema requires.
                body = re.sub(rb"<w:zoom(?![^>]*w:percent)", b'<w:zoom w:percent="100"', body)
            elif name == "_rels/.rels":
                body = re.sub(rb'<Relationship [^>]*Target="docProps/thumbnail.jpeg"\s*/>', b"", body)
            out.writestr(item, body)


# ---------------------------------------------------------------- Word

def rgb(hex_):
    return RGBColor.from_string(hex_)


def style_font(style, face, size, color, bold=None, italic=None):
    style.font.name = face
    style.font.size = Pt(size)
    style.font.color.rgb = rgb(color)
    rpr = style.element.get_or_add_rPr()
    # The stock styles point at theme colors and fonts, which would win over these.
    for el in rpr.iter(qn("w:color")):
        for attr in ("w:themeColor", "w:themeShade", "w:themeTint"):
            el.attrib.pop(qn(attr), None)
    fonts = rpr.find(qn("w:rFonts"))
    for attr in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
        fonts.attrib.pop(qn(attr), None)
    fonts.set(qn("w:cs"), face)
    if bold is not None:
        style.font.bold = bold
    if italic is not None:
        style.font.italic = italic


# Elements that must follow w:pBdr in w:pPr, and w:tblBorders / w:tblCellMar in w:tblPr (ECMA-376 order).
AFTER_PBDR = ("w:shd", "w:tabs", "w:suppressAutoHyphens", "w:kinsoku", "w:wordWrap", "w:overflowPunct",
              "w:topLinePunct", "w:autoSpaceDE", "w:autoSpaceDN", "w:bidi", "w:adjustRightInd", "w:snapToGrid",
              "w:spacing", "w:ind", "w:contextualSpacing", "w:mirrorIndents", "w:suppressOverlap", "w:jc",
              "w:textDirection", "w:textAlignment", "w:textboxTightWrap", "w:outlineLvl", "w:divId",
              "w:cnfStyle", "w:rPr", "w:sectPr", "w:pPrChange")
AFTER_TBLBORDERS = ("w:shd", "w:tblLayout", "w:tblCellMar", "w:tblLook", "w:tblCaption", "w:tblDescription")
AFTER_TBLCELLMAR = ("w:tblLook", "w:tblCaption", "w:tblDescription")


def para_border(paragraph, edge, size_pt, color, space=0):
    ppr = paragraph._p.get_or_add_pPr()
    borders = ppr.find(qn("w:pBdr"))
    if borders is None:
        borders = docx_xml(f"<w:pBdr {nsdecls('w')}/>")
        ppr.insert_element_before(borders, *AFTER_PBDR)
    borders.append(docx_xml(
        f'<w:{edge} {nsdecls("w")} w:val="single" w:sz="{int(size_pt * 8)}" w:space="{space}" w:color="{color}"/>'))


def add_field(paragraph, instr, placeholder="1", size=None, color=None):
    run = paragraph.add_run()
    run._r.append(docx_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="begin"/>'))
    run = paragraph.add_run()
    run._r.append(docx_xml(f'<w:instrText {nsdecls("w")} xml:space="preserve"> {instr} </w:instrText>'))
    run = paragraph.add_run()
    run._r.append(docx_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="separate"/>'))
    shown = paragraph.add_run(placeholder)
    run = paragraph.add_run()
    run._r.append(docx_xml(f'<w:fldChar {nsdecls("w")} w:fldCharType="end"/>'))
    if size:
        shown.font.size = Pt(size)
    if color:
        shown.font.color.rgb = rgb(color)
    return shown


def small_run(paragraph, text, size, color=b.STEEL, bold=False):
    run = paragraph.add_run(text)
    run.font.size = Pt(size)
    run.font.color.rgb = rgb(color)
    run.font.bold = bold
    return run


def tight(paragraph, after=0):
    fmt = paragraph.paragraph_format
    fmt.space_before = Pt(0)
    fmt.space_after = Pt(after)
    fmt.line_spacing_rule = WD_LINE_SPACING.SINGLE
    return paragraph


def no_borders(table):
    tbl_pr = table._tbl.tblPr
    tbl_pr.insert_element_before(docx_xml(
        f'<w:tblBorders {nsdecls("w")}>' + "".join(
            f'<w:{e} w:val="nil"/>' for e in ("top", "left", "bottom", "right", "insideH", "insideV")
        ) + "</w:tblBorders>"), *AFTER_TBLBORDERS)
    tbl_pr.insert_element_before(docx_xml(
        f'<w:tblCellMar {nsdecls("w")}><w:left w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar>'),
        *AFTER_TBLCELLMAR)


def base_document(title, subject):
    d = docx.Document()
    st = d.styles
    normal = st["Normal"]
    style_font(normal, b.BODY_FONT, 10.5, b.SLATE)
    pf = normal.paragraph_format
    pf.line_spacing_rule = WD_LINE_SPACING.EXACTLY
    pf.line_spacing = Pt(14)
    pf.space_after = Pt(8)

    for name, size, color, before, after in (
        ("Title", 34, b.SLATE, 0, 6),
        ("Heading 1", 22, b.SLATE, 20, 6),
        ("Heading 2", 16, b.SLATE, 14, 4),
    ):
        s = st[name]
        style_font(s, b.DISPLAY_FONT, size, color, bold=True)
        s.paragraph_format.space_before = Pt(before)
        s.paragraph_format.space_after = Pt(after)
        s.paragraph_format.line_spacing_rule = WD_LINE_SPACING.SINGLE
    # The stock Title has a colored bottom border; the brand rule is drawn where it's wanted instead.
    title_ppr = st["Title"].element.get_or_add_pPr()
    for el in title_ppr.findall(qn("w:pBdr")):
        title_ppr.remove(el)

    h3 = st["Heading 3"]
    style_font(h3, b.BODY_FONT, 10.5, b.PURPLE, bold=True)
    h3.paragraph_format.space_before = Pt(10)
    h3.paragraph_format.space_after = Pt(2)

    style_font(st["Subtitle"], b.BODY_FONT, 13, b.STEEL, italic=False)
    for el in st["Subtitle"].element.rPr.findall(qn("w:spacing")):
        st["Subtitle"].element.rPr.remove(el)
    st["Subtitle"].paragraph_format.line_spacing_rule = WD_LINE_SPACING.SINGLE
    style_font(st["Caption"], b.BODY_FONT, 8.5, b.STEEL, bold=False)
    style_font(st["Quote"], b.BODY_FONT, 12, b.PURPLE, italic=False)
    st["Quote"].paragraph_format.left_indent = Inches(0.25)
    for name in ("List Bullet", "List Number"):
        st[name].paragraph_format.space_after = Pt(4)
    for name in ("Header", "Footer"):
        style_font(st[name], b.BODY_FONT, 8, b.STEEL)
        # The stock center and right tabs assume 1 in margins; each header sets its own.
        st[name].paragraph_format.tab_stops.clear_all()

    props = d.core_properties
    props.title = title
    props.subject = subject
    props.author = b.COMPANY
    props.last_modified_by = b.COMPANY
    props.comments = "Carson Labs brand template. Fonts: Barlow Condensed Bold and Inter (see fonts/)."
    props.keywords = "Carson Labs; template"
    d._body.clear_content()
    add_table_style(d)
    return d


def letter_size(section, top, bottom, left, right, header, footer):
    section.page_width, section.page_height = Inches(8.5), Inches(11)
    section.top_margin, section.bottom_margin = Inches(top), Inches(bottom)
    section.left_margin, section.right_margin = Inches(left), Inches(right)
    section.header_distance, section.footer_distance = Inches(header), Inches(footer)


def continuation_header(header, text_width, label=None):
    p = tight(header.paragraphs[0])
    p.paragraph_format.tab_stops.add_tab_stop(Inches(text_width), WD_TAB_ALIGNMENT.RIGHT)
    p.add_run().add_picture(str(MARK_SMALL), width=Inches(0.4 if label is None else 0.3))
    if label:
        small_run(p, "   " + label, 8)
    p.add_run("\t")
    small_run(p, "Page ", 8)
    add_field(p, "PAGE", size=8, color=b.STEEL)
    if label:
        small_run(p, " of ", 8)
        add_field(p, "NUMPAGES", size=8, color=b.STEEL)


def build_letterhead(path):
    """Style guide "Letterhead (US Letter, portrait)", in Carson Labs colors:
    the accent rule is Deep Purple because orange is DrainBid's."""
    d = base_document("Carson Labs letterhead", "Letter")
    s = d.sections[0]
    letter_size(s, top=1.75, bottom=0.95, left=0.75, right=0.75, header=0.6, footer=0.5)
    s.different_first_page_header_footer = True
    text_width = 7.0

    # First page: logo left, three contact lines right, then the purple rule.
    fh = s.first_page_header
    t = fh.add_table(rows=1, cols=2, width=Inches(text_width))
    t.alignment = WD_TABLE_ALIGNMENT.LEFT
    no_borders(t)
    left, right = t.rows[0].cells
    left.width, right.width = Inches(3.0), Inches(4.0)
    tight(left.paragraphs[0]).add_run().add_picture(str(LOGO_LIGHT), width=Inches(1.6))
    lines = ["[Street address]", "[City, ST ZIP]", "[Phone]  ·  [Email]  ·  [Website]"]
    for i, line in enumerate(lines):
        p = right.paragraphs[0] if i == 0 else right.add_paragraph()
        tight(p).alignment = WD_ALIGN_PARAGRAPH.RIGHT
        small_run(p, line, 8)
    # The header's own empty first paragraph would sit above the table; move it below as the rule.
    rule = fh.paragraphs[0]
    fh._element.append(rule._p)
    # An empty 2 pt line whose bottom border is the rule, 0.25 in below the logo.
    fmt = tight(rule).paragraph_format
    fmt.line_spacing_rule = WD_LINE_SPACING.EXACTLY
    fmt.line_spacing = Pt(2)
    fmt.space_before = Pt(16)
    para_border(rule, "bottom", 3, b.PURPLE)

    continuation_header(s.header, text_width)

    for footer in (s.first_page_footer, s.footer):
        p = tight(footer.paragraphs[0])
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        small_run(p, f"{b.LEGAL_NAME}  ·  [City, State]", 7.5)

    # The date sits at 1.75 in and the recipient block at 2.0 in from the top edge,
    # 0.875 in from the left, to show through a #10 window envelope.
    tight(d.add_paragraph("[Month day, year]"), after=4)
    for line in ("[Recipient name]", "[Title, company]", "[Street address]", "[City, ST ZIP]"):
        p = tight(d.add_paragraph(line))
        p.paragraph_format.left_indent = Inches(0.125)
        p.paragraph_format.line_spacing_rule = WD_LINE_SPACING.EXACTLY
        p.paragraph_format.line_spacing = Pt(14)
    gap = d.add_paragraph()
    gap.paragraph_format.space_after = Pt(18)
    d.add_paragraph("Dear [name],")
    d.add_paragraph(
        "Start the letter here. Body text is Inter 10.5 pt on 14 pt leading in Dark Slate, and the "
        "styles in this template already carry that. Type over this text, or paste with Keep Text Only "
        "so the styles stay intact.")
    d.add_paragraph(
        "Keep it short and concrete: say what you need in the first paragraph, give the facts that "
        "support it, then say what happens next. Use Heading 3 for a short run-in heading if a longer "
        "letter needs one.")
    d.add_paragraph("Thank you for your time.")
    d.add_paragraph("Sincerely,").paragraph_format.space_after = Pt(36)
    tight(d.add_paragraph("[Your name]"))
    tight(d.add_paragraph(f"[Title], {b.COMPANY}"))

    buf = io.BytesIO()
    d.save(buf)
    finish_package(buf.getvalue(), path)


def build_report(path):
    d = base_document("Carson Labs report", "Report")
    s = d.sections[0]
    letter_size(s, top=1.0, bottom=1.0, left=1.0, right=1.0, header=0.5, footer=0.5)
    s.different_first_page_header_footer = True
    text_width = 6.5

    # Cover
    p = tight(d.add_paragraph(), after=0)
    p.add_run().add_picture(str(LOGO_LIGHT), width=Inches(2.2))
    spacer = d.add_paragraph()
    spacer.paragraph_format.space_before = Pt(150)
    d.add_paragraph("[Report title, eight words at most]", style="Title")
    d.add_paragraph("[One line on what this report covers]", style="Subtitle")
    r = d.add_paragraph()
    r.paragraph_format.space_before = Pt(10)
    r.paragraph_format.space_after = Pt(14)
    r.paragraph_format.right_indent = Inches(text_width - 1.2)
    para_border(r, "bottom", 3, b.PURPLE)
    tight(d.add_paragraph("Prepared for [name or organization]"), after=2)
    tight(d.add_paragraph("[Month year]  ·  Version [1.0]"), after=0)
    fine = d.add_paragraph()
    fine.paragraph_format.space_before = Pt(170)
    small_run(fine, f"{b.LEGAL_NAME}. Confidential: prepared for the named recipient only.", 7.5)
    d.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    # Contents and sample body
    d.add_paragraph("Contents", style="Heading 1")
    toc = d.add_paragraph()
    add_field(toc, 'TOC \\o "1-2" \\h \\z \\u', "Right-click here and choose Update Field to build the contents.",
              color=b.STEEL)
    d.add_paragraph().add_run().add_break(WD_BREAK.PAGE)

    d.add_paragraph("Summary", style="Heading 1")
    d.add_paragraph(
        "Open with the answer: what this report found and what you recommend, in two or three "
        "sentences. Body text is Inter 10.5 pt; headings are Barlow Condensed Bold.")
    d.add_paragraph("What we looked at", style="Heading 2")
    for line in ("Use List Bullet for lists like this one.", "Keep each point to a line or two.",
                 "Put numbers in tables, not in long sentences."):
        d.add_paragraph(line, style="List Bullet")
    d.add_paragraph("Findings", style="Heading 2")
    d.add_paragraph("Tables use the Carson Labs table style: Deep Purple header, light rules, numbers right-aligned.")
    rows = [("Item", "Measure", "Value"), ("[Item]", "[Unit]", "[0]"), ("[Item]", "[Unit]", "[0]"),
            ("[Item]", "[Unit]", "[0]")]
    t = d.add_table(rows=len(rows), cols=3)
    t.style = d.styles["Carson Labs Table"]
    for i, row in enumerate(rows):
        for j, val in enumerate(row):
            cell = t.cell(i, j)
            cell.text = val
            cp = tight(cell.paragraphs[0])
            if j == 2:
                cp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            if i == 0:
                # Word applies the style's header row; this makes LibreOffice and Google Docs match.
                cell._tc.get_or_add_tcPr().append(
                    docx_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="{b.PURPLE}"/>'))
                run = cp.runs[0]
                run.font.bold = True
                run.font.color.rgb = rgb(b.WHITE)
    d.add_paragraph("Table 1. [Caption: what the table shows and where the numbers come from.]", style="Caption")
    d.add_paragraph("Detail", style="Heading 3")
    d.add_paragraph("Heading 3 is a short purple run-in heading for detail inside a section.")
    d.add_paragraph("A pull quote or key takeaway goes in the Quote style.", style="Quote")
    d.add_paragraph("Next steps", style="Heading 1")
    d.add_paragraph("Say who does what, and by when.")

    continuation_header(s.header, text_width, label="[Report title]")
    small_run(tight(s.footer.paragraphs[0]), f"{b.LEGAL_NAME}  ·  Confidential", 7.5)

    buf = io.BytesIO()
    d.save(buf)
    finish_package(buf.getvalue(), path)


def add_table_style(document):
    """A custom table style: purple header row with white bold text, Steel 200
    hairlines between rows, no vertical rules."""
    xml = f'''<w:style {nsdecls("w")} w:type="table" w:customStyle="1" w:styleId="CarsonLabsTable">
  <w:name w:val="Carson Labs Table"/><w:basedOn w:val="TableNormal"/><w:uiPriority w:val="40"/><w:qFormat/>
  <w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/></w:pPr>
  <w:rPr><w:sz w:val="19"/></w:rPr>
  <w:tblPr><w:tblBorders>
    <w:top w:val="single" w:sz="4" w:space="0" w:color="{b.STEEL_LINE}"/>
    <w:bottom w:val="single" w:sz="4" w:space="0" w:color="{b.STEEL_LINE}"/>
    <w:insideH w:val="single" w:sz="4" w:space="0" w:color="{b.STEEL_LINE}"/>
  </w:tblBorders>
  <w:tblCellMar><w:top w:w="72" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="72" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr>
  <w:tblStylePr w:type="firstRow"><w:rPr><w:b/><w:color w:val="FFFFFF"/></w:rPr>
    <w:tcPr><w:shd w:val="clear" w:color="auto" w:fill="{b.PURPLE}"/></w:tcPr></w:tblStylePr>
</w:style>'''
    document.styles.element.append(docx_xml(xml))


# ---------------------------------------------------------- PowerPoint

P_NS = 'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" ' \
       'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ' \
       'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
WIDE_W, WIDE_H = PIn(13.333), PIn(7.5)


def next_id(sp_tree):
    ids = [int(x) for x in sp_tree.xpath(".//p:cNvPr/@id")]
    return max(ids + [1]) + 1


def add_pic(part, sp_tree, path, x, y, w, name):
    from PIL import Image
    with Image.open(path) as im:
        h = int(w * im.height / im.width)
    _, rid = part.get_or_add_image_part(str(path))
    sp_tree.append(pptx_xml(
        f'<p:pic {P_NS}><p:nvPicPr><p:cNvPr id="{next_id(sp_tree)}" name="{name}" descr="Carson Labs logo"/>'
        f'<p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr userDrawn="1"/></p:nvPicPr>'
        f'<p:blipFill><a:blip r:embed="{rid}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>'
        f'<p:spPr><a:xfrm><a:off x="{int(x)}" y="{int(y)}"/><a:ext cx="{int(w)}" cy="{h}"/></a:xfrm>'
        f'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>'))


def add_rect(sp_tree, x, y, w, h, color, name):
    sp_tree.append(pptx_xml(
        f'<p:sp {P_NS}><p:nvSpPr><p:cNvPr id="{next_id(sp_tree)}" name="{name}"/><p:cNvSpPr/>'
        f'<p:nvPr userDrawn="1"/></p:nvSpPr><p:spPr><a:xfrm><a:off x="{int(x)}" y="{int(y)}"/>'
        f'<a:ext cx="{int(w)}" cy="{int(h)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'
        f'<a:solidFill><a:srgbClr val="{color}"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr></p:sp>'))


def add_slide_number(sp_tree, color):
    sp_tree.append(pptx_xml(
        f'<p:sp {P_NS}><p:nvSpPr><p:cNvPr id="{next_id(sp_tree)}" name="Slide number"/><p:cNvSpPr txBox="1"/>'
        f'<p:nvPr userDrawn="1"/></p:nvSpPr><p:spPr><a:xfrm><a:off x="{int(PIn(11.733))}" y="{int(PIn(6.86))}"/>'
        f'<a:ext cx="{int(PIn(1.0))}" cy="{int(PIn(0.3))}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'
        f'<a:noFill/></p:spPr><p:txBody><a:bodyPr wrap="none" lIns="0" tIns="0" rIns="0" bIns="0" anchor="ctr"/>'
        f'<a:lstStyle/><a:p><a:pPr algn="r"/><a:fld id="{{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}}" type="slidenum">'
        f'<a:rPr lang="en-US" sz="1000"><a:solidFill><a:srgbClr val="{color}"/></a:solidFill></a:rPr>'
        f'<a:t>&#8249;#&#8250;</a:t></a:fld></a:p></p:txBody></p:sp>'))


def set_background(cSld, color):
    for old in cSld.findall(qn_p("bg")):
        cSld.remove(old)
    cSld.insert(0, pptx_xml(
        f'<p:bg {P_NS}><p:bgPr><a:solidFill><a:srgbClr val="{color}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>'))


def qn_p(tag):
    return "{http://schemas.openxmlformats.org/presentationml/2006/main}" + tag


def qn_a(tag):
    return "{http://schemas.openxmlformats.org/drawingml/2006/main}" + tag


def dark_layout(layout, bg):
    """A dark band layout: text colors flip through a color-map override, so
    tables and charts placed on it flip too."""
    el = layout._element
    el.set("showMasterSp", "0")
    set_background(el.find(qn_p("cSld")), bg)
    for old in el.findall(qn_p("clrMapOvr")):
        el.remove(old)
    ovr = pptx_xml(
        f'<p:clrMapOvr {P_NS}><a:overrideClrMapping bg1="dk1" tx1="lt1" bg2="dk2" tx2="lt2" accent1="accent1" '
        f'accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" '
        f'hlink="hlink" folHlink="folHlink"/></p:clrMapOvr>')
    el.insert(list(el).index(el.find(qn_p("cSld"))) + 1, ovr)


def ph_style(ph, size, color=None, bold=None, align=None, anchor=None, font=None):
    """Sets a layout placeholder's level-1 text look through its lstStyle."""
    tx = ph._element.find(qn_p("txBody"))
    if anchor:
        tx.find(qn_a("bodyPr")).set("anchor", anchor)
    lst = tx.find(qn_a("lstStyle"))
    for child in list(lst):
        lst.remove(child)
    attrs = f' algn="{align}"' if align else ""
    rattrs = f' sz="{int(size * 100)}"' + (f' b="{int(bold)}"' if bold is not None else "")
    fill = f'<a:solidFill><a:srgbClr val="{color}"/></a:solidFill>' if color else ""
    face = f'<a:latin typeface="{font}"/>' if font else ""
    lst.append(pptx_xml(f'<a:lvl1pPr {P_NS}{attrs}><a:buNone/><a:defRPr{rattrs}>{fill}{face}</a:defRPr></a:lvl1pPr>'))


def place(shape, x, y, w, h):
    shape.left, shape.top, shape.width, shape.height = PIn(x), PIn(y), PIn(w), PIn(h)


def build_presentation(path):
    prs = Presentation()
    k = WIDE_W / prs.slide_width
    prs.slide_width, prs.slide_height = WIDE_W, WIDE_H
    master = prs.slide_master
    layouts = master.slide_layouts

    # Widen every placeholder from 4:3 to 16:9. Placeholders without their own
    # position inherit the master's, so they are left alone.
    for owner in [master, *layouts]:
        for shape in owner.placeholders:
            if shape._element.spPr.find(qn_a("xfrm")) is not None:
                shape.left, shape.width = Emu(int(shape.left * k)), Emu(int(shape.width * k))

    # Drop the two vertical-text layouts; nobody needs them.
    for name in ("Title and Vertical Text", "Vertical Title and Text"):
        layout = next(l for l in layouts if l.name == name)
        layouts.remove(layout)

    # Master text: Barlow Condensed Bold titles, left aligned; Inter body; purple bullets.
    tx = master._element.find(qn_p("txStyles"))
    title_l1 = tx.find(qn_p("titleStyle")).find(qn_a("lvl1pPr"))
    title_l1.set("algn", "l")
    title_rpr = title_l1.find(qn_a("defRPr"))
    title_rpr.set("sz", "3600")
    title_rpr.set("b", "1")
    body = tx.find(qn_p("bodyStyle"))
    for lvl, size in zip(range(1, 10), (2000, 1800, 1600, 1400, 1400, 1400, 1400, 1400, 1400)):
        ppr = body.find(qn_a(f"lvl{lvl}pPr"))
        ppr.find(qn_a("defRPr")).set("sz", str(size))
        if ppr.find(qn_a("buClr")) is None:
            ppr.insert(0, pptx_xml(f'<a:buClr {P_NS}><a:schemeClr val="accent1"/></a:buClr>'))
        spc = ppr.find(qn_a("spcBef"))
        if spc is not None:
            spc.find(qn_a("spcPct")).set("val", "40000")

    m_title = next(p for p in master.placeholders if p.placeholder_format.type == 1)
    m_body = next(p for p in master.placeholders if p.placeholder_format.type == 2)
    place(m_title, 0.6, 0.45, 12.13, 1.0)
    m_title._element.find(qn_p("txBody")).find(qn_a("bodyPr")).set("anchor", "b")
    place(m_body, 0.6, 1.75, 12.13, 4.85)
    # Shrink-on-overflow renders text far too small in LibreOffice and Google Slides.
    for ph in (m_title, m_body):
        body_pr = ph._element.find(qn_p("txBody")).find(qn_a("bodyPr"))
        for fit in body_pr.findall(qn_a("normAutofit")):
            body_pr.remove(fit)
    # Brand footer: purple rule under the title, mark bottom left, slide number bottom right.
    # It replaces the stock date/footer/number placeholders, which slides never showed anyway.
    tree = master.shapes._spTree
    add_rect(tree, PIn(0.6), PIn(1.5), PIn(0.9), PIn(0.05), b.PURPLE, "Accent rule")
    add_pic(master.part, tree, MARK_SMALL, PIn(0.6), PIn(6.86), PIn(0.3), "Carson Labs mark")
    add_slide_number(tree, b.STEEL)
    for ph in list(master.placeholders):
        if ph.placeholder_format.type in (15, 16, 13):  # slide number, footer, date
            ph._element.getparent().remove(ph._element)

    by_name = {l.name: l for l in layouts}

    # Layouts whose title sits elsewhere don't get the accent rule from the master.
    for name in ("Content with Caption", "Picture with Caption"):
        by_name[name]._element.set("showMasterSp", "0")

    # Title slide: slate band, stacked dark logo, big left-aligned title.
    ts = by_name["Title Slide"]
    dark_layout(ts, b.SLATE)
    add_pic(ts.part, ts.shapes._spTree, LOGO_STACKED_DARK, PIn(0.6), PIn(0.6), PIn(1.9), "Carson Labs logo")
    for ph in ts.placeholders:
        t = ph.placeholder_format.type
        if t == 3:  # center title
            place(ph, 0.6, 2.9, 11.0, 2.0)
            ph_style(ph, 54, b.WHITE, bold=True, align="l", anchor="b", font="+mj-lt")
        elif t == 4:  # subtitle
            place(ph, 0.6, 5.05, 11.0, 0.9)
            ph_style(ph, 20, b.STEEL_LIGHT, align="l", anchor="t")
        else:
            ph._element.getparent().remove(ph._element)
    add_rect(ts.shapes._spTree, PIn(0.6), PIn(4.93), PIn(1.2), PIn(0.06), b.LAVENDER, "Accent rule")

    # Section header: night band, title over a lavender rule.
    sh = by_name["Section Header"]
    dark_layout(sh, b.NIGHT)
    for ph in sh.placeholders:
        t = ph.placeholder_format.type
        if t == 1:
            place(ph, 0.6, 2.2, 11.0, 1.8)
            ph_style(ph, 48, b.WHITE, bold=True, align="l", anchor="b")
        elif t == 2:
            place(ph, 0.6, 4.35, 11.0, 1.0)
            ph_style(ph, 20, b.STEEL_LIGHT, align="l", anchor="t")
        else:
            ph._element.getparent().remove(ph._element)
    add_rect(sh.shapes._spTree, PIn(0.6), PIn(4.15), PIn(1.2), PIn(0.06), b.LAVENDER, "Accent rule")
    add_pic(sh.part, sh.shapes._spTree, b.ROOT / "mark/carsonlabs-mark-dark-512.png",
            PIn(0.6), PIn(6.6), PIn(0.5), "Carson Labs mark")

    # Footer placeholders on the light layouts would duplicate the master's slide number,
    # and the stock layouts' text sizes were set for 4:3; cap them at the master's.
    master_sizes = {f"lvl{i}pPr": sz for i, sz in zip(range(1, 10), (20, 18, 16, 14, 14, 14, 14, 14, 14))}
    for layout in layouts:
        if layout in (ts, sh):
            continue
        for ph in list(layout.placeholders):
            if ph.placeholder_format.type in (15, 16, 13):
                ph._element.getparent().remove(ph._element)
                continue
            if ph.placeholder_format.type == 1:
                continue
            lst = ph._element.find(qn_p("txBody")).find(qn_a("lstStyle"))
            for lvl in lst:
                rpr = lvl.find(qn_a("defRPr"))
                cap = master_sizes.get(lvl.tag.split("}")[1])
                if rpr is not None and cap and rpr.get("sz") and int(rpr.get("sz")) > cap * 100:
                    rpr.set("sz", str(cap * 100))

    # Sample slides showing each layout in use.
    s = prs.slides.add_slide(ts)
    s.shapes.title.text = "Presentation title, eight words at most"
    s.placeholders[1].text = "Presenter name  ·  Month year"

    s = prs.slides.add_slide(by_name["Title and Content"])
    s.shapes.title.text = "Agenda"
    tf = s.placeholders[1].text_frame
    for i, line in enumerate(("Where we are", "What we're building", "What we need from you", "Questions")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = line

    s = prs.slides.add_slide(sh)
    s.shapes.title.text = "Section title"
    s.placeholders[1].text = "One line on what this section covers"

    s = prs.slides.add_slide(by_name["Two Content"])
    s.shapes.title.text = "Two ideas side by side"
    for ph, lines in zip(list(s.placeholders)[1:3], (
            ("Left column point", "Keep bullets to one line", "Three to five per column"),
            ("Right column point", "Same length as the left", "Parallel wording reads faster"))):
        tf = ph.text_frame
        for i, line in enumerate(lines):
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            p.text = line

    s = prs.slides.add_slide(by_name["Title Only"])
    s.shapes.title.text = "Charts take the theme colors in order"
    data = CategoryChartData()
    data.categories = ["Q1", "Q2", "Q3", "Q4"]
    data.add_series("Series 1", (4, 5, 6, 7))
    data.add_series("Series 2", (3, 4, 4, 5))
    data.add_series("Series 3", (2, 2, 3, 3))
    gf = s.shapes.add_chart(XL_CHART_TYPE.COLUMN_CLUSTERED, PIn(0.6), PIn(1.8), PIn(12.13), PIn(4.4), data)
    chart = gf.chart
    chart.has_legend = True
    chart.legend.position = XL_LEGEND_POSITION.TOP
    chart.legend.include_in_layout = False
    chart.font.size = PPt(12)
    chart.value_axis.has_major_gridlines = True
    chart.value_axis.major_gridlines.format.line.color.rgb = PRGB.from_string(b.STEEL_LINE)
    chart.value_axis.format.line.fill.background()
    note = s.shapes.add_textbox(PIn(0.6), PIn(6.3), PIn(10), PIn(0.35))
    note.text_frame.text = "Sample data. Right-click the chart and choose Edit Data to use your own."
    run = note.text_frame.paragraphs[0].runs[0]
    run.font.size = PPt(11)
    run.font.color.rgb = PRGB.from_string(b.STEEL)

    s = prs.slides.add_slide(by_name["Title Only"])
    s.shapes.title.text = "Tables use the theme's purple header"
    rows = [("Item", "Owner", "Due", "Status"), ("[Item]", "[Name]", "[Date]", "[Status]"),
            ("[Item]", "[Name]", "[Date]", "[Status]"), ("[Item]", "[Name]", "[Date]", "[Status]")]
    tbl = s.shapes.add_table(len(rows), 4, PIn(0.6), PIn(1.8), PIn(12.13), PIn(2.4)).table
    for i, row in enumerate(rows):
        for j, val in enumerate(row):
            cell = tbl.cell(i, j)
            cell.text = val
            cell.text_frame.paragraphs[0].runs[0].font.size = PPt(16)

    s = prs.slides.add_slide(ts)
    s.shapes.title.text = "Thank you"
    s.placeholders[1].text = "[Name]  ·  [Email]  ·  [Phone]"

    props = prs.core_properties
    props.title = "Carson Labs presentation"
    props.author = b.COMPANY
    props.last_modified_by = b.COMPANY
    props.keywords = "Carson Labs; template"
    props.comments = "Carson Labs brand template. Fonts: Barlow Condensed Bold and Inter (see fonts/)."

    buf = io.BytesIO()
    prs.save(buf)
    finish_package(buf.getvalue(), path)


# --------------------------------------------------------------- Excel

def build_workbook(path):
    # openpyxl seeds both the Normal style and font 0 from this module global.
    stock_font = xl_workbook.DEFAULT_FONT
    xl_workbook.DEFAULT_FONT = Font(name=b.BODY_FONT, size=10, color=b.SLATE, family=2, scheme="minor")
    try:
        wb = Workbook()
    finally:
        xl_workbook.DEFAULT_FONT = stock_font
    wb.loaded_theme = b.theme_xml()

    thin = Side(style="thin", color=b.STEEL_LINE)
    styles = {
        "CL Title": NamedStyle("CL Title", font=Font(name=b.DISPLAY_FONT, size=24, bold=True, color=b.SLATE)),
        "CL Heading": NamedStyle("CL Heading", font=Font(name=b.DISPLAY_FONT, size=15, bold=True, color=b.SLATE)),
        "CL Note": NamedStyle("CL Note", font=Font(name=b.BODY_FONT, size=9, color=b.STEEL)),
        "CL Input": NamedStyle(
            "CL Input", font=Font(name=b.BODY_FONT, size=10, color=b.PURPLE),
            fill=PatternFill("solid", fgColor=b.LAVENDER), border=Border(bottom=thin),
            number_format='#,##0.00;(#,##0.00);"-"'),
        "CL Number": NamedStyle(
            "CL Number", font=Font(name=b.BODY_FONT, size=10, color=b.SLATE), border=Border(bottom=thin),
            number_format='#,##0.00;(#,##0.00);"-"'),
        "CL Total": NamedStyle(
            "CL Total", font=Font(name=b.BODY_FONT, size=10, bold=True, color=b.SLATE),
            border=Border(top=Side(style="medium", color=b.SLATE), bottom=Side(style="double", color=b.SLATE)),
            number_format='#,##0.00;(#,##0.00);"-"'),
    }
    for st in styles.values():
        wb.add_named_style(st)

    ws = wb.active
    ws.title = "Budget"
    ws.sheet_view.showGridLines = False
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    logo = XlImage(str(LOGO_LIGHT))
    logo.width, logo.height = 154, int(154 * 253 / 1200)
    ws.add_image(logo, "A1")
    ws.row_dimensions[1].height = 30
    ws["A3"] = "[Workbook title]"
    ws["A3"].style = "CL Title"
    ws.row_dimensions[3].height = 32
    ws["A4"] = "[One line on what this sheet tracks.]  Shaded cells are inputs; everything else is calculated."
    ws["A4"].style = "CL Note"

    head_row, first, last = 6, 7, 16
    row_sum = "BudgetLines[[#This Row],[Jan]:[Dec]]"
    headers = ["Line item", *months, "Total"]
    for c, text in enumerate(headers, start=1):
        cell = ws.cell(head_row, c, text)
        cell.alignment = Alignment(horizontal="left" if c == 1 else "right")
        # Excel draws this from the table style; set it directly so other apps match.
        cell.font = Font(name=b.BODY_FONT, size=10, bold=True, color=b.WHITE)
        cell.fill = PatternFill("solid", fgColor=b.PURPLE)
    for r in range(first, last + 1):
        ws.cell(r, 1, f"[Line item {r - first + 1}]").border = Border(bottom=thin)
        for c in range(2, 14):
            ws.cell(r, c).style = "CL Input"
        total = ws.cell(r, 14, f"=SUM({row_sum})")
        total.style = "CL Number"
        total.font = Font(name=b.BODY_FONT, size=10, bold=True, color=b.SLATE)
    # The table's own totals row stays at the bottom as rows are added, and the
    # Total column fills itself into new rows.
    tr = last + 1
    table = Table(displayName="BudgetLines", ref=f"A{head_row}:N{tr}", totalsRowCount=1)
    table.tableStyleInfo = TableStyleInfo(name="TableStyleMedium2", showRowStripes=False)
    table._initialise_columns()
    for col in table.tableColumns:
        col.name = ws.cell(head_row, col.id).value
        if col.id == 1:
            col.totalsRowLabel = "Total"
        else:
            col.totalsRowFunction = "sum"
    table.tableColumns[-1].calculatedColumnFormula = TableFormula(attr_text=f"SUM({row_sum})")
    ws.add_table(table)
    ws.cell(tr, 1, "Total").style = "CL Total"
    for c in range(2, 15):
        ws.cell(tr, c, f"=SUBTOTAL(109,BudgetLines[{headers[c - 1]}])").style = "CL Total"
    ws.cell(tr + 2, 1, "Press Tab in the last cell, or right-click > Insert > Table Rows Above, to add lines.").style = "CL Note"

    ws.column_dimensions["A"].width = 30
    for c in range(2, 14):
        ws.column_dimensions[ws.cell(1, c).column_letter].width = 11
    ws.column_dimensions["N"].width = 13
    ws.freeze_panes = f"B{first}"
    ws.print_title_rows = f"{head_row}:{head_row}"
    ws.page_setup.orientation = "landscape"
    ws.page_setup.paperSize = ws.PAPERSIZE_LETTER
    ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_margins.left = ws.page_margins.right = 0.5
    footer_font = f'&"{b.BODY_FONT},Regular"&8&K{b.STEEL}'
    ws.oddFooter.left.text = f"{footer_font}{b.LEGAL_NAME}"
    ws.oddFooter.right.text = f"{footer_font}Page &P of &N"
    ws.oddHeader.right.text = f"{footer_font}&A"

    # Read me: how the workbook works and the palette, with hex codes.
    rm = wb.create_sheet("Read me")
    rm.sheet_view.showGridLines = False
    rm.column_dimensions["A"].width = 6
    rm.column_dimensions["B"].width = 22
    rm.column_dimensions["C"].width = 12
    rm.column_dimensions["D"].width = 60
    rm["B2"] = "How to use this workbook"
    rm["B2"].style = "CL Heading"
    tips = [
        "Inputs are lavender with purple text (cell style CL Input). Formulas are plain.",
        "Cell styles are under Home > Cell Styles > Custom: CL Title, CL Heading, CL Note, CL Input, CL Number, CL Total.",
        "Charts and tables take the theme colors: Page Layout > Colors shows Carson Labs.",
        "Install Barlow Condensed and Inter (fonts folder) before sending a file, or Excel substitutes them.",
    ]
    for i, tip in enumerate(tips):
        rm.cell(3 + i, 2, tip)
    rm["B9"] = "Palette"
    rm["B9"].style = "CL Heading"
    palette = [
        ("Dark Slate", b.SLATE, "Text, headers, dark bands"),
        ("Night Slate", b.NIGHT, "Deepest band"),
        ("Deep Purple", b.PURPLE, "The one accent: table headers, links, first chart series"),
        ("Lavender", b.LAVENDER, "Input cells, soft fills; the rule on dark plates"),
        ("Steel 700", b.STEEL_DARK, "Chart series"),
        ("Steel 500", b.STEEL, "Secondary text"),
        ("Steel 300", b.STEEL_LIGHT, "Chart series; secondary text on dark only"),
        ("Steel 200", b.STEEL_LINE, "Hairlines and borders"),
        ("Off-White", b.OFF_WHITE, "Page tint; text on dark"),
    ]
    for i, (name, hex_, use) in enumerate(palette):
        r = 10 + i
        rm.cell(r, 1).fill = PatternFill("solid", fgColor=hex_)
        rm.cell(r, 2, name)
        rm.cell(r, 3, f"#{hex_}").style = "CL Note"
        rm.cell(r, 4, use).style = "CL Note"
        rm.row_dimensions[r].height = 20
    rm.cell(20, 2, "No orange: orange belongs to DrainBid.").style = "CL Note"
    rm.page_setup.orientation = "landscape"
    rm.page_setup.paperSize = rm.PAPERSIZE_LETTER
    rm.page_setup.fitToWidth, rm.page_setup.fitToHeight = 1, 0
    rm.sheet_properties.pageSetUpPr.fitToPage = True

    wb.active = 0
    wb.template = True
    wb.properties.title = "Carson Labs workbook"
    wb.properties.creator = b.COMPANY
    wb.properties.lastModifiedBy = b.COMPANY
    wb.properties.keywords = "Carson Labs; template"
    wb.save(path)


def main():
    b.check_contrast()
    OUT.mkdir(exist_ok=True)
    build_letterhead(OUT / "CarsonLabs-Letterhead.dotx")
    build_report(OUT / "CarsonLabs-Report.dotx")
    build_presentation(OUT / "CarsonLabs-Presentation.potx")
    build_workbook(OUT / "CarsonLabs-Workbook.xltx")
    print("wrote", ", ".join(sorted(p.name for p in OUT.iterdir())))


if __name__ == "__main__":
    main()

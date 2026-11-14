#!/usr/bin/env python3
"""Build a quiz document from a verifica JSON file.

Page 1: multiple-choice questions (5 to 20)
Next:   true/false statements (5 to 20) and/or open questions (5 to 20)
Last:   answer key (correct letter / true-false + explanation, model answers)

Usage:
    python build_verifica.py verifica.json                  # -> Verifica-<Title>.docx
    python build_verifica.py verifica.json --pdf            # -> also .pdf
    python build_verifica.py verifica.json --separate-key   # -> also Soluzioni-<Title>.docx
    python build_verifica.py verifica.json -o out.docx
"""

import argparse
import json
import re
import sys
from pathlib import Path

from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

OPTION_LETTERS = "ABCDEFGH"

# Successors of w:pBdr inside w:pPr, so the border element is inserted in
# schema order no matter what was set on the paragraph before.
_PBDR_SUCCESSORS = (
    "w:shd", "w:tabs", "w:suppressAutoHyphens", "w:kinsoku", "w:wordWrap",
    "w:overflowPunct", "w:topLinePunct", "w:autoSpaceDE", "w:autoSpaceDN",
    "w:bidi", "w:adjustRightInd", "w:snapToGrid", "w:spacing", "w:ind",
    "w:contextualSpacing", "w:mirrorIndents", "w:suppressOverlap", "w:jc",
    "w:textDirection", "w:textAlignment", "w:textboxTightWrap", "w:outlineLvl",
    "w:divId", "w:cnfStyle", "w:rPr", "w:sectPr", "w:pPrChange",
)

LABELS = {
    "it": {
        "mc_title": "Domande a scelta multipla",
        "open_title": "Domande aperte",
        "key_title": "Soluzioni",
        "name": "Nome", "class": "Classe", "date": "Data",
        "mc_hint": "Segna con una crocetta l'unica risposta corretta.",
        "open_hint": "Rispondi sulle righe usando frasi complete.",
        "key_mc": "Scelta multipla", "key_open": "Domande aperte",
        "key_note": "Foglio per l'insegnante - non consegnare all'alunno.",
        "score": "Punteggio:", "points": "punti",
        "tf_title": "Vero o falso",
        "tf_hint": "Per ogni frase segna con una crocetta V (vero) o F (falso).",
        "key_tf": "Vero o falso", "t": "V", "f": "F", "true": "VERO", "false": "FALSO",
    },
    "en": {
        "mc_title": "Multiple choice questions",
        "open_title": "Open questions",
        "key_title": "Answer key",
        "name": "Name", "class": "Class", "date": "Date",
        "mc_hint": "Tick the one correct answer.",
        "open_hint": "Answer on the lines using full sentences.",
        "key_mc": "Multiple choice", "key_open": "Open questions",
        "key_note": "Teacher's sheet - do not hand out to the pupil.",
        "score": "Score:", "points": "points",
        "tf_title": "True or false",
        "tf_hint": "Tick T (true) or F (false) for each sentence.",
        "key_tf": "True or false", "t": "T", "f": "F", "true": "TRUE", "false": "FALSE",
    },
}


def labels_for(lang):
    return LABELS.get((lang or "en").lower()[:2], LABELS["en"])


# --------------------------------------------------------------------------
# input validation
# --------------------------------------------------------------------------

def load_quiz(path):
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    errors = []

    if not data.get("title"):
        errors.append("missing 'title'")

    mc = data.get("multiple_choice") or []
    op = data.get("open_questions") or []
    tf = data.get("true_false") or []
    if not 5 <= len(mc) <= 20:
        errors.append("'multiple_choice' has %d items, expected 5 to 20" % len(mc))
    if not tf and not op:
        errors.append("provide 'true_false', 'open_questions', or both")
    if tf and not 5 <= len(tf) <= 20:
        errors.append("'true_false' has %d items, expected 5 to 20" % len(tf))
    if op and not 5 <= len(op) <= 20:
        errors.append("'open_questions' has %d items, expected 5 to 20" % len(op))

    for i, q in enumerate(tf, 1):
        if not q.get("statement"):
            errors.append("true_false[%d]: missing 'statement'" % i)
        if not isinstance(q.get("answer"), bool):
            errors.append("true_false[%d]: 'answer' must be true or false" % i)
        if not q.get("explanation"):
            errors.append("true_false[%d]: missing 'explanation'" % i)

    for i, q in enumerate(mc, 1):
        opts = q.get("options") or []
        if len(opts) < 2:
            errors.append("multiple_choice[%d]: needs at least 2 options" % i)
        if not isinstance(q.get("answer"), int) or not 0 <= q.get("answer", -1) < len(opts):
            errors.append("multiple_choice[%d]: 'answer' must be a 0-based index into options" % i)
        if not q.get("question"):
            errors.append("multiple_choice[%d]: missing 'question'" % i)
        if not q.get("explanation"):
            errors.append("multiple_choice[%d]: missing 'explanation'" % i)

    for i, q in enumerate(op, 1):
        if not q.get("question"):
            errors.append("open_questions[%d]: missing 'question'" % i)
        if not q.get("model_answer"):
            errors.append("open_questions[%d]: missing 'model_answer'" % i)

    if errors:
        sys.exit("Invalid quiz file:\n  - " + "\n  - ".join(errors))

    if len(set(q["answer"] for q in mc)) == 1:
        print("WARNING: every correct answer is the same letter - shuffle the options.",
              file=sys.stderr)
    if tf:
        n_true = sum(1 for q in tf if q["answer"])
        if min(n_true, len(tf) - n_true) < len(tf) // 3:
            print("WARNING: %d true / %d false - balance the true/false statements."
                  % (n_true, len(tf) - n_true), file=sys.stderr)

    return data


# --------------------------------------------------------------------------
# DOCX
# --------------------------------------------------------------------------

def _ruled(paragraph):
    """Give a paragraph a thin bottom border, so it reads as a writing line."""
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), "6")
    bottom.set(qn("w:space"), "1")
    bottom.set(qn("w:color"), "AAAAAA")
    pBdr.append(bottom)
    pPr.insert_element_before(pBdr, *_PBDR_SUCCESSORS)
    return paragraph


def _para(doc, text="", size=11, bold=False, italic=False, before=0, after=4,
          color=None, indent=None):
    p = doc.add_paragraph()
    pf = p.paragraph_format
    pf.space_before = Pt(before)
    pf.space_after = Pt(after)
    if indent is not None:
        pf.left_indent = Cm(indent)
    if text:
        run = p.add_run(text)
        run.bold = bold
        run.italic = italic
        run.font.size = Pt(size)
        if color:
            run.font.color.rgb = RGBColor.from_string(color)
    return p


def _page_header(doc, lab, title, subtitle, page_title, with_fields):
    _para(doc, title.upper(), size=17, bold=True, after=0)
    if subtitle:
        _para(doc, subtitle, size=10, italic=True, color="555555", after=6)
    if with_fields:
        line = "%s: ______________________   %s: __________   %s: ____________" % (
            lab["name"], lab["class"], lab["date"])
        _para(doc, line, size=10, color="555555", after=10)
    _para(doc, page_title, size=13, bold=True, before=2, after=2)


def _extra_count(data):
    return len(data.get("true_false") or []) + len(data.get("open_questions") or [])


def _cell_border(cell, sides=("top", "left", "bottom", "right"), size=8, color="555555"):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = OxmlElement("w:tcBorders")
    for side in sides:
        el = OxmlElement("w:%s" % side)
        el.set(qn("w:val"), "single")
        el.set(qn("w:sz"), str(size))
        el.set(qn("w:color"), color)
        borders.append(el)
    tcPr.append(borders)


def _fixed_widths(table, widths_cm):
    """Word and LibreOffice read column widths from w:tblGrid, not from the
    cells: write the grid and switch the table to a fixed layout."""
    tbl = table._tbl
    tblPr = tbl.tblPr
    layout = OxmlElement("w:tblLayout")
    layout.set(qn("w:type"), "fixed")
    tblPr.append(layout)
    grid = tbl.tblGrid
    for gc, w in zip(grid.findall(qn("w:gridCol")), widths_cm):
        gc.set(qn("w:w"), str(int(w * 567)))
    for row in table.rows:
        for cell, w in zip(row.cells, widths_cm):
            cell.width = Cm(w)


def _tf_table(doc, lab, items):
    """Statement | the two tick boxes, one row per statement."""
    from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
    from docx.enum.text import WD_ALIGN_PARAGRAPH

    table = doc.add_table(rows=1 + len(items), cols=2)
    _fixed_widths(table, (14.3, 2.7))

    def boxes(cell, text, bold=False, size=11, font=None):
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_after = Pt(0)
        run = p.add_run(text)
        run.bold = bold
        run.font.size = Pt(size)
        if font:
            run.font.name = font
            run._r.get_or_add_rPr().get_or_add_rFonts().set(qn("w:eastAsia"), font)

    boxes(table.rows[0].cells[1], "%s      %s" % (lab["t"], lab["f"]), bold=True, size=10)
    for i, q in enumerate(items, 1):
        cells = table.rows[i].cells
        cells[0].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        p = cells[0].paragraphs[0]
        p.paragraph_format.space_before = Pt(4)
        p.paragraph_format.space_after = Pt(4)
        run = p.add_run("%d. %s" % (i, q["statement"]))
        run.font.size = Pt(11)
        boxes(cells[1], "\u2610    \u2610", size=16, font="Segoe UI Symbol")
        _cell_border(cells[0], sides=("bottom",), size=4, color="DDDDDD")
        _cell_border(cells[1], sides=("bottom",), size=4, color="DDDDDD")


def _new_docx():
    doc = Document()

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(11)

    for section in doc.sections:
        section.page_width = Cm(21.0)
        section.page_height = Cm(29.7)
        section.top_margin = Cm(1.8)
        section.bottom_margin = Cm(1.8)
        section.left_margin = Cm(2.0)
        section.right_margin = Cm(2.0)

    return doc


def _append_key_docx(doc, data, lab):
    title = data["title"]
    subtitle = data.get("subject", "")
    _page_header(doc, lab, title, subtitle, lab["key_title"], with_fields=False)
    _para(doc, lab["key_note"], size=10, italic=True, color="555555", after=8)

    # a long quiz gets a denser key, so that it stays compact
    dense = len(data["multiple_choice"]) + _extra_count(data) > 12
    hsize, tsize, gap = (9.5, 8.5, 0.5) if dense else (11, 10, 3)

    _para(doc, lab["key_mc"], size=12, bold=True, before=4, after=3)
    for i, q in enumerate(data["multiple_choice"], 1):
        letter = OPTION_LETTERS[q["answer"]]
        p = _para(doc, "", size=hsize, after=gap, indent=0.3)
        head = p.add_run("%d. %s) %s" % (i, letter, q["options"][q["answer"]]))
        head.bold = True
        head.font.size = Pt(hsize)
        tail = p.add_run("  -  " + q["explanation"])
        tail.font.size = Pt(tsize)
        tail.font.color.rgb = RGBColor.from_string("444444")

    if data.get("true_false"):
        _para(doc, lab["key_tf"], size=12, bold=True, before=8, after=3)
        for i, q in enumerate(data["true_false"], 1):
            p = _para(doc, "", size=hsize, after=gap, indent=0.3)
            head = p.add_run("%d. %s" % (i, lab["true"] if q["answer"] else lab["false"]))
            head.bold = True
            head.font.size = Pt(hsize)
            tail = p.add_run("  -  " + q["explanation"])
            tail.font.size = Pt(tsize)
            tail.font.color.rgb = RGBColor.from_string("444444")

    if data.get("open_questions"):
        oq_q_size = hsize if dense else 10
        oq_a_size = tsize if dense else 10
        oq_q_after = 0.5 if dense else 1
        oq_a_after = 2 if dense else 5
        _para(doc, lab["key_open"], size=12, bold=True, before=10, after=3)
        for i, q in enumerate(data["open_questions"], 1):
            _para(doc, "%d. %s" % (i, q["question"]), size=oq_q_size, bold=True, after=oq_q_after, indent=0.3)
            _para(doc, q["model_answer"], size=oq_a_size, color="444444", after=oq_a_after, indent=0.6)

    total = len(data["multiple_choice"]) + _extra_count(data)
    _para(doc, "%s ____ / %d %s" % (lab["score"], total, lab["points"]),
          size=10, italic=True, color="555555", before=3 if dense else 10, after=0)


def build_docx(data, out_path):
    lab = labels_for(data.get("language"))
    doc = _new_docx()

    title = data["title"]
    subtitle = data.get("subject", "")

    # --- multiple choice --------------------------------------------------
    _page_header(doc, lab, title, subtitle, lab["mc_title"], with_fields=True)
    _para(doc, lab["mc_hint"], size=10, italic=True, color="555555", after=8)

    for i, q in enumerate(data["multiple_choice"], 1):
        # keep_with_next: a question never splits from its options across pages
        p = _para(doc, "%d. %s" % (i, q["question"]), size=11, bold=True, before=6, after=2)
        p.paragraph_format.keep_with_next = True
        for j, opt in enumerate(q["options"]):
            p = _para(doc, "%s) %s" % (OPTION_LETTERS[j], opt), size=11, indent=0.8, after=1)
            p.paragraph_format.keep_with_next = j < len(q["options"]) - 1

    # --- true/false -------------------------------------------------------
    if data.get("true_false"):
        doc.add_page_break()
        _page_header(doc, lab, title, subtitle, lab["tf_title"], with_fields=True)
        _para(doc, lab["tf_hint"], size=10, italic=True, color="555555", after=8)
        _tf_table(doc, lab, data["true_false"])

    # --- open questions ---------------------------------------------------
    if data.get("open_questions"):
        doc.add_page_break()
        _page_header(doc, lab, title, subtitle, lab["open_title"], with_fields=True)
        _para(doc, lab["open_hint"], size=10, italic=True, color="555555", after=8)

        for i, q in enumerate(data["open_questions"], 1):
            p = _para(doc, "%d. %s" % (i, q["question"]), size=11, bold=True, before=6, after=4)
            p.paragraph_format.keep_with_next = True
            n_lines = int(q.get("lines", 3))
            for k in range(n_lines):
                rp = _ruled(_para(doc, "", size=11, after=8, indent=0.3))
                rp.paragraph_format.keep_with_next = k < n_lines - 1

    # --- answer key -------------------------------------------------------
    doc.add_page_break()
    _append_key_docx(doc, data, lab)

    doc.save(str(out_path))
    return out_path


def build_key_docx(data, out_path):
    """Build a standalone DOCX containing only the answer key."""
    lab = labels_for(data.get("language"))
    doc = _new_docx()
    _append_key_docx(doc, data, lab)
    doc.save(str(out_path))
    return out_path


# --------------------------------------------------------------------------
# PDF (optional)
# --------------------------------------------------------------------------

def _pdf_context(data):
    from xml.sax.saxutils import escape

    from reportlab.lib.pagesizes import A4
    from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
    from reportlab.lib.units import cm
    from reportlab.platypus import (Flowable, HRFlowable, KeepTogether, PageBreak,
                                    Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle)

    lab = labels_for(data.get("language"))
    base = getSampleStyleSheet()["Normal"]
    S = {
        "title": ParagraphStyle("t", base, fontName="Helvetica-Bold", fontSize=16, leading=19, spaceAfter=2),
        "sub": ParagraphStyle("s", base, fontName="Helvetica-Oblique", fontSize=9, leading=12, textColor="#555555", spaceAfter=6),
        "fields": ParagraphStyle("f", base, fontSize=9.5, leading=13, textColor="#555555", spaceAfter=10),
        "h2": ParagraphStyle("h", base, fontName="Helvetica-Bold", fontSize=12.5, leading=15, spaceBefore=6, spaceAfter=3),
        "hint": ParagraphStyle("hi", base, fontName="Helvetica-Oblique", fontSize=9.5, leading=12, textColor="#555555", spaceAfter=8),
        "q": ParagraphStyle("q", base, fontName="Helvetica-Bold", fontSize=10.5, leading=14, spaceBefore=6, spaceAfter=2),
        "opt": ParagraphStyle("o", base, fontSize=10.5, leading=14, leftIndent=0.8 * cm, spaceAfter=1),
        "ans": ParagraphStyle("a", base, fontSize=10, leading=13, leftIndent=0.6 * cm, textColor="#444444", spaceAfter=5),
        "ans_d": ParagraphStyle("ad", base, fontSize=8.5, leading=10.8, leftIndent=0.6 * cm, textColor="#444444", spaceAfter=2),
        "key": ParagraphStyle("k", base, fontSize=10.5, leading=14, leftIndent=0.3 * cm, spaceAfter=3),
    }

    def header(story, page_title, with_fields):
        story.append(Paragraph(escape(data["title"].upper()), S["title"]))
        if data.get("subject"):
            story.append(Paragraph(escape(data["subject"]), S["sub"]))
        if with_fields:
            story.append(Paragraph(
                "%s: ______________________&nbsp;&nbsp;&nbsp;"
                "%s: __________&nbsp;&nbsp;&nbsp;"
                "%s: ____________" % (lab["name"], lab["class"], lab["date"]),
                S["fields"]))
        story.append(Paragraph(escape(page_title), S["h2"]))

    return {
        "escape": escape, "A4": A4, "cm": cm, "base": base,
        "ParagraphStyle": ParagraphStyle, "Flowable": Flowable,
        "HRFlowable": HRFlowable, "KeepTogether": KeepTogether,
        "PageBreak": PageBreak, "Paragraph": Paragraph,
        "SimpleDocTemplate": SimpleDocTemplate, "Spacer": Spacer,
        "Table": Table, "TableStyle": TableStyle,
        "lab": lab, "S": S, "header": header,
    }


def _append_key_pdf(story, data, ctx):
    escape = ctx["escape"]
    Paragraph = ctx["Paragraph"]
    ParagraphStyle = ctx["ParagraphStyle"]
    Spacer = ctx["Spacer"]
    cm = ctx["cm"]
    lab = ctx["lab"]
    S = ctx["S"]

    ctx["header"](story, lab["key_title"], False)
    story.append(Paragraph(escape(lab["key_note"]), S["hint"]))
    # a long quiz gets a denser key, so that it stays compact
    dense = len(data["multiple_choice"]) + _extra_count(data) > 12
    key = ParagraphStyle("kd", S["key"], fontSize=9.3, leading=11.6, spaceAfter=1.5) if dense else S["key"]
    small = 8.2 if dense else 9
    story.append(Paragraph(escape(lab["key_mc"]), S["h2"]))
    for i, q in enumerate(data["multiple_choice"], 1):
        letter = OPTION_LETTERS[q["answer"]]
        story.append(Paragraph(
            "<b>%d. %s) %s</b><font size=%s color='#444444'> &ndash; %s</font>" % (
                i, letter, escape(q["options"][q["answer"]]), small, escape(q["explanation"])),
            key))
    if data.get("true_false"):
        story.append(Paragraph(escape(lab["key_tf"]), S["h2"]))
        for i, q in enumerate(data["true_false"], 1):
            story.append(Paragraph(
                "<b>%d. %s</b><font size=%s color='#444444'> &ndash; %s</font>" % (
                    i, lab["true"] if q["answer"] else lab["false"], small, escape(q["explanation"])),
                key))
    if data.get("open_questions"):
        ans_style = S["ans_d"] if dense else S["ans"]
        story.append(Paragraph(escape(lab["key_open"]), S["h2"]))
        for i, q in enumerate(data["open_questions"], 1):
            story.append(Paragraph("<b>%d. %s</b>" % (i, escape(q["question"])), key))
            story.append(Paragraph(escape(q["model_answer"]), ans_style))

    total = len(data["multiple_choice"]) + _extra_count(data)
    story.append(Spacer(1, 0.4 * cm))
    story.append(Paragraph(
        "%s ____ / %d %s" % (lab["score"], total, lab["points"]), S["hint"]))


def _save_pdf(story, data, out_path, ctx):
    cm = ctx["cm"]
    ctx["SimpleDocTemplate"](
        str(out_path), pagesize=ctx["A4"],
        topMargin=1.8 * cm, bottomMargin=1.8 * cm,
        leftMargin=2.0 * cm, rightMargin=2.0 * cm,
        title=data["title"], author="appunti-lezione",
    ).build(story)
    return out_path


def build_pdf(data, out_path):
    ctx = _pdf_context(data)
    escape = ctx["escape"]
    Paragraph = ctx["Paragraph"]
    ParagraphStyle = ctx["ParagraphStyle"]
    KeepTogether = ctx["KeepTogether"]
    PageBreak = ctx["PageBreak"]
    Spacer = ctx["Spacer"]
    HRFlowable = ctx["HRFlowable"]
    Table = ctx["Table"]
    TableStyle = ctx["TableStyle"]
    Flowable = ctx["Flowable"]
    cm = ctx["cm"]
    lab = ctx["lab"]
    S = ctx["S"]
    base = ctx["base"]
    header = ctx["header"]

    story = []
    header(story, lab["mc_title"], True)
    story.append(Paragraph(escape(lab["mc_hint"]), S["hint"]))
    for i, q in enumerate(data["multiple_choice"], 1):
        block = [Paragraph("%d. %s" % (i, escape(q["question"])), S["q"])]
        for j, opt in enumerate(q["options"]):
            block.append(Paragraph("%s) %s" % (OPTION_LETTERS[j], escape(opt)), S["opt"]))
        story.append(KeepTogether(block))

    if data.get("true_false"):
        story.append(PageBreak())
        header(story, lab["tf_title"], True)
        story.append(Paragraph(escape(lab["tf_hint"]), S["hint"]))

        class TickBox(Flowable):
            """A small empty square to tick, the same size on every row."""
            def __init__(self, size):
                Flowable.__init__(self)
                self.size = size

            def wrap(self, aw, ah):
                return self.size, self.size

            def draw(self):
                self.canv.setLineWidth(0.9)
                self.canv.setStrokeColor("#444444")
                self.canv.rect(0, 0, self.size, self.size, stroke=1, fill=0)

        bold = ParagraphStyle("tfh", base, fontName="Helvetica-Bold", fontSize=10, alignment=1)
        stmt = ParagraphStyle("tfs", base, fontSize=10.5, leading=14)
        box = 0.42 * cm
        rows = [["", Paragraph(lab["t"], bold), Paragraph(lab["f"], bold)]]
        for i, q in enumerate(data["true_false"], 1):
            rows.append([Paragraph("%d. %s" % (i, escape(q["statement"])), stmt),
                         TickBox(box), TickBox(box)])
        t = Table(rows, colWidths=[14.2 * cm, 1.4 * cm, 1.4 * cm])
        style = [("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                 ("ALIGN", (1, 0), (-1, -1), "CENTER"),
                 ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                 ("LEFTPADDING", (0, 0), (0, -1), 0), ("RIGHTPADDING", (0, 0), (0, -1), 10),
                 ("LINEBELOW", (0, 1), (-1, -1), 0.3, "#DDDDDD")]
        t.setStyle(TableStyle(style))
        story.append(t)

    if data.get("open_questions"):
        story.append(PageBreak())
        header(story, lab["open_title"], True)
        story.append(Paragraph(escape(lab["open_hint"]), S["hint"]))
        for i, q in enumerate(data["open_questions"], 1):
            block = [Paragraph("%d. %s" % (i, escape(q["question"])), S["q"])]
            for _ in range(int(q.get("lines", 3))):
                block.append(Spacer(1, 0.55 * cm))
                block.append(HRFlowable(width="100%", thickness=0.4, color="#AAAAAA"))
            story.append(KeepTogether(block))

    story.append(PageBreak())
    _append_key_pdf(story, data, ctx)

    return _save_pdf(story, data, out_path, ctx)


def build_key_pdf(data, out_path):
    """Build a standalone PDF containing only the answer key."""
    ctx = _pdf_context(data)
    story = []
    _append_key_pdf(story, data, ctx)
    return _save_pdf(story, data, out_path, ctx)


# --------------------------------------------------------------------------

def slugify(text):
    text = re.sub(r"[^\w\s-]", "", text, flags=re.UNICODE).strip()
    return re.sub(r"[\s_-]+", "-", text) or "verifica"


def main():
    ap = argparse.ArgumentParser(
        description="Build a quiz document from a verifica JSON file.")
    ap.add_argument("quiz_json", help="path to the verifica JSON file")
    ap.add_argument("-o", "--output",
                    help="output .docx path (default: Verifica-<Title>.docx next to the JSON)")
    ap.add_argument("--pdf", action="store_true",
                    help="also render a PDF with the same base name")
    ap.add_argument("--separate-key", action="store_true",
                    help="also save the answer key as Soluzioni-<Title>.docx (and .pdf with --pdf)")
    args = ap.parse_args()

    src = Path(args.quiz_json)
    data = load_quiz(src)

    if args.output:
        docx_path = Path(args.output)
    else:
        docx_path = src.parent / ("Verifica-%s.docx" % slugify(data["title"]))
    docx_path.parent.mkdir(parents=True, exist_ok=True)
    build_docx(data, docx_path)
    print("DOCX: %s" % docx_path)

    if args.pdf:
        pdf_path = docx_path.with_suffix(".pdf")
        build_pdf(data, pdf_path)
        print("PDF:  %s" % pdf_path)

    if args.separate_key:
        key_docx_path = src.parent / ("Soluzioni-%s.docx" % slugify(data["title"]))
        build_key_docx(data, key_docx_path)
        print("KEY DOCX: %s" % key_docx_path)
        if args.pdf:
            key_pdf_path = key_docx_path.with_suffix(".pdf")
            build_key_pdf(data, key_pdf_path)
            print("KEY PDF:  %s" % key_pdf_path)


if __name__ == "__main__":
    main()

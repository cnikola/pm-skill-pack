#!/usr/bin/env python3
"""Print the text of a .docx, .pptx or .xlsx file as Markdown-ish plain text.

Standard library only (no installs). Usage: python3 extract_text.py <file>
Office files are zip archives of XML; this reads the XML and prints the text.
It never writes files and never runs anything.
"""
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
S = '{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'


def docx(z):
    root = ET.fromstring(z.read('word/document.xml'))
    for p in root.iter(W + 'p'):
        style = p.find(f'{W}pPr/{W}pStyle')
        text = ''.join(t.text or '' for t in p.iter(W + 't')).strip()
        if not text:
            continue
        level = re.search(r'Heading(\d)', style.get(W + 'val', '')) if style is not None else None
        print(('#' * int(level.group(1)) + ' ' if level else '') + text)


def pptx(z):
    slides = sorted((n for n in z.namelist() if re.fullmatch(r'ppt/slides/slide\d+\.xml', n)),
                    key=lambda n: int(re.search(r'(\d+)', n).group(1)))
    for i, name in enumerate(slides, 1):
        print(f'\n## Slide {i}')
        root = ET.fromstring(z.read(name))
        for p in root.iter(A + 'p'):
            text = ''.join(t.text or '' for t in p.iter(A + 't')).strip()
            if text:
                print(f'- {text}')


def xlsx(z):
    shared = []
    if 'xl/sharedStrings.xml' in z.namelist():
        for si in ET.fromstring(z.read('xl/sharedStrings.xml')).iter(S + 'si'):
            shared.append(''.join(t.text or '' for t in si.iter(S + 't')))
    sheets = sorted(n for n in z.namelist() if re.fullmatch(r'xl/worksheets/sheet\d+\.xml', n))
    for name in sheets:
        print(f'\n## {name.rsplit("/", 1)[-1][:-4]}')
        for row in ET.fromstring(z.read(name)).iter(S + 'row'):
            cells = []
            for c in row.iter(S + 'c'):
                v = c.find(S + 'v')
                inline = c.find(f'{S}is/{S}t')
                val = inline.text if inline is not None else (v.text if v is not None else '')
                if c.get('t') == 's' and val:
                    val = shared[int(val)]
                cells.append(val or '')
            if any(cells):
                print(' | '.join(cells))


HANDLERS = {'.docx': docx, '.pptx': pptx, '.xlsx': xlsx}

if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Usage: python3 extract_text.py <file.docx|file.pptx|file.xlsx>')
    path = sys.argv[1]
    ext = path[path.rfind('.'):].lower()
    if ext not in HANDLERS:
        sys.exit(f'Unsupported type {ext!r}: use .docx, .pptx or .xlsx (Read handles PDF, text and images directly).')
    try:
        with zipfile.ZipFile(path) as z:
            HANDLERS[ext](z)
    except (zipfile.BadZipFile, KeyError, ET.ParseError) as e:
        sys.exit(f'Could not read {path}: {e}. Ask the user to export it as PDF or paste the text.')

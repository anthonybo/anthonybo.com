"""Builds 'Bocchino Block', the pixel face for the name on the home page.
Only the letters the name uses are drawn. Each glyph is a 16-row grid; '#' is a filled pixel.
Run: python3 scripts/build-name-font.py  ->  public/fonts/bocchino-block.woff2
"""
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

CELL_W, CELL_H = 100, 100          # square pixels
GAP = 1                            # columns of space after each letter
ROWS = 16
# Traced from the approved comp by sampling its pixels (16 rows per letter, a cell is ink when
# most of it is lit), then cleaned where the comp's dither left noise. Letters keep their own widths.
G = {
 'A': ["....#######....", "....#######....", "...#########...", "...#########...", ".######.######.", ".#####...#####.", ".#####...#####.", "###############", "###############", "###############", "###############", "######...######", "#####.....#####", "#####.....#####", "#####.....#####", "#####.....#####"],
 'N': ["#####.....####", "#####.....####", "######....####", "#######...####", "#######...####", "########..####", "#########.####", "##############", "#####.########", "#####.########", "#####..#######", "#####...######", "#####....#####", "#####....#####", "#####.....####", "#####.....####"],
 'T': ["###########", "###########", "###########", "###########", "...#####...", "...#####...", "...#####...", "...#####...", "...#####...", "...#####...", "...#####...", "...#####...", "...#####...", "...#####...", "...#####...", "...#####..."],
 'H': ["####....####", "####....####", "####....####", "####....####", "####....####", "############", "############", "############", "############", "############", "####....####", "####....####", "####....####", "####....####", "####....####", "####....####"],
 'O': ["..########..", ".##########.", ".##########.", "############", "####....####", "####....####", "####....####", "####....####", "####....####", "####....####", "####....####", "############", "############", ".##########.", "..########..", "..########.."],
 'Y': ["#####....#####", "#####....#####", "#####....#####", "#####....#####", ".#####..#####.", ".#####..#####.", ".############.", "..##########..", "...########...", "...########...", "....######....", "....######....", "....######....", "....######....", "....######....", "....######...."],
 'B': ["##########..", "###########.", "############", "############", "####....####", "####....####", "############", "##########..", "###########.", "############", "####....####", "####....####", "############", "############", "###########.", "##########.."],
 'C': ["..########..", "..########..", ".##########.", "############", "####....####", "####....##..", "####........", "####........", "####........", "####........", "####....####", "############", "############", ".##########.", "..########..", "...######..."],
 'I': ["####", "####", "####", "####", "####", "####", "####", "####", "####", "####", "####", "####", "####", "####", "####", "####"],
}

def draw(rows):
    pen = TTGlyphPen(None)
    for r, line in enumerate(rows):
        y0 = (ROWS - 1 - r) * CELL_H
        c = 0
        while c < len(line):
            if line[c] == '#':
                start = c
                while c < len(line) and line[c] == '#':
                    c += 1
                x0, x1 = start * CELL_W, c * CELL_W
                pen.moveTo((x0, y0)); pen.lineTo((x0, y0 + CELL_H)); pen.lineTo((x1, y0 + CELL_H)); pen.lineTo((x1, y0)); pen.closePath()
            else:
                c += 1
    return pen.glyph()

order = ['.notdef', 'space'] + list(G)
fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder(order)
cmap = {ord(' '): 'space'}
for ch in G:
    cmap[ord(ch)] = ch
    cmap[ord(ch.lower())] = ch
fb.setupCharacterMap(cmap)
glyphs = {'.notdef': TTGlyphPen(None).glyph(), 'space': TTGlyphPen(None).glyph()}
glyphs.update({ch: draw(rows) for ch, rows in G.items()})
fb.setupGlyf(glyphs)
adv = {n: (len(G[n][0]) + GAP) * CELL_W for n in G}
adv['space'] = 4 * CELL_W; adv['.notdef'] = 0
fb.setupHorizontalMetrics({n: (adv[n], 0) for n in order})
cap = ROWS * CELL_H
fb.setupHorizontalHeader(ascent=cap + 60, descent=-120)
fb.setupNameTable({'familyName': 'Bocchino Block', 'styleName': 'Regular'})
fb.setupOS2(sTypoAscender=cap + 60, sTypoDescender=-120, usWinAscent=cap + 60, usWinDescent=120, sCapHeight=cap)
fb.setupPost()
fb.font.flavor = 'woff2'
fb.save('public/fonts/bocchino-block.woff2')
print('wrote public/fonts/bocchino-block.woff2')

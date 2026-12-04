"""Renders the attached PDF at 200 dpi (full book pages + section/figure crops) into export/_sc_pages2/.
Crop boxes are in PDF points (page is 610 x 794). Re-runnable: overwrites the same files.
Usage: python crops.py <path to SC_cases_12_17_18_29-32.pdf>
File names use the BOOK printed page: bk<page>.jpg (full page), bk<page>_<part>.jpg (crop)."""
import os, sys, warnings
warnings.filterwarnings('ignore')
import pymupdf

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
OUT = os.path.join(ROOT, 'export', '_sc_pages2')
DPI = 200
BOOK_FIRST = {1: 33, 4: 46, 6: 48, 8: 78, 12: 82, 16: 86, 19: 89}   # first attached-PDF page of each case -> book page
# attached-PDF page (1-based) -> book printed page (explicit, matches the brief)
PDF_TO_BOOK = {1: 33, 2: 34, 3: 35, 4: 46, 5: 47, 6: 48, 7: 49, 8: 78, 9: 79, 10: 80, 11: 81, 12: 82, 13: 83, 14: 84,
               15: 85, 16: 86, 17: 87, 18: 88, 19: 89, 20: 90, 21: 91}

# book page -> {part: (x0, y0, x1, y1)} in PDF points
CROPS = {
    33: {'exam': (40, 108, 560, 505), 'figs': (70, 508, 520, 735)},
    34: {'pres': (40, 66, 575, 198), 'qa': (40, 226, 560, 732)},
    35: {'qa': (40, 62, 560, 214), 'fig3': (50, 340, 276, 590), 'fig4': (285, 445, 520, 684)},
    46: {'exam': (40, 118, 560, 325), 'pres': (40, 356, 575, 458), 'fig': (60, 480, 540, 620)},
    47: {'qa': (40, 66, 560, 708)},
    48: {'exam': (40, 118, 560, 296), 'pres': (40, 326, 575, 440), 'fig': (60, 455, 540, 572)},
    49: {'qa': (40, 66, 560, 752)},
    78: {'exam': (40, 118, 560, 525), 'pres': (40, 583, 590, 708), 'fig': (334, 298, 515, 510)},
    79: {'figs': (60, 64, 520, 500), 'qa': (40, 540, 560, 758)},
    80: {'qa': (40, 64, 560, 755)},
    81: {'qa': (40, 64, 560, 450), 'fig': (60, 470, 540, 735)},
    82: {'exam': (40, 118, 560, 722)},
    83: {'fig1': (100, 70, 470, 365), 'pres': (40, 380, 575, 535), 'fig2': (80, 545, 520, 735)},
    84: {'qa': (40, 66, 560, 756)},
    85: {'qa': (40, 64, 560, 392)},
    86: {'exam': (40, 118, 560, 308), 'fig': (140, 309, 420, 606), 'pres': (40, 620, 575, 735)},
    87: {'figs': (60, 60, 520, 535), 'qa': (40, 565, 560, 752)},
    88: {'qa': (40, 64, 605, 716), 'fig1': (310, 258, 600, 490), 'fig2': (310, 490, 600, 716)},
    89: {'exam': (40, 118, 560, 300), 'figs': (50, 340, 520, 605), 'pres': (40, 644, 575, 730)},
    90: {'figs': (50, 62, 520, 530), 'qa': (40, 540, 560, 745)},
    91: {'qa': (40, 86, 560, 730)},
}


def main(pdf):
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):                       # drop renders from earlier crop specs
        if f.endswith('.jpg'): os.remove(os.path.join(OUT, f))
    doc = pymupdf.open(pdf)
    assert len(doc) == 21, 'expected the 21-page attached PDF'
    for i, page in enumerate(doc, 1):
        bk = PDF_TO_BOOK[i]
        # sanity: the printed page number must be on the page (locate by header text, not by position)
        assert f'\n{bk} \n' in page.get_text() or f'\n{bk}\n' in page.get_text() or str(bk) in page.get_text(), (i, bk)
        page.get_pixmap(dpi=DPI).save(os.path.join(OUT, f'bk{bk}.jpg'), jpg_quality=88)
        for part, (x0, y0, x1, y1) in CROPS.get(bk, {}).items():
            page.get_pixmap(dpi=DPI, clip=pymupdf.Rect(x0, y0, x1, y1)).save(os.path.join(OUT, f'bk{bk}_{part}.jpg'), jpg_quality=88)
    print('rendered', len([f for f in os.listdir(OUT) if f.endswith('.jpg')]), 'images ->', OUT)


if __name__ == '__main__':
    main(sys.argv[1])

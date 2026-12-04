"""Renders book pages 53-77 (Cases 20-28) of 'SC book.pdf' at 200 dpi into export/_sc_pages3/ :
bk<page>.jpg = full page, bk<page>_<part>.jpg = section / figure crop. Boxes are PDF points (page 610 x 794).
The book PDF page number equals the printed page number for these pages. Re-runnable (stale jpgs are removed first).
Usage: python scripts/import/sc-batch3/crops.py "SC book.pdf" """
import os, sys, glob, warnings
warnings.filterwarnings('ignore')
import pymupdf
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
OUT = os.path.join(ROOT, 'export', '_sc_pages3'); DPI = 200
CROPS = {
 53: {'exam': (40,118,608,425), 'figs': (60,462,500,700)},
 54: {'pres': (40,66,575,275), 'qa': (40,318,600,718)},
 55: {'qa': (40,64,540,210), 'figs': (55,272,520,725)},
 56: {'exam': (40,118,520,612), 'pres': (40,607,520,742)},
 57: {'figs': (50,62,520,520), 'qa': (40,562,520,741)},
 58: {'qa': (40,62,520,758), 'fig': (318,418,512,630)},
 59: {'exam': (40,118,520,328), 'fig': (60,340,520,600), 'pres': (40,632,520,742)},
 60: {'qa': (40,66,520,552), 'fig': (305,240,490,460)},
 61: {'exam': (40,118,520,572), 'pres': (40,592,520,748)},
 62: {'figs': (65,96,515,325), 'qa': (40,350,520,728)},
 63: {'qa': (40,66,520,478), 'fig': (120,490,430,752)},
 64: {'exam': (40,118,520,277), 'fig': (85,312,455,525), 'pres': (40,610,520,718)},
 65: {'qa': (40,94,520,425), 'figs': (85,445,500,650)},
 66: {'exam': (40,118,520,392), 'pres': (40,462,520,708), 'fig': (335,492,512,695)},
 67: {'qa': (40,66,520,688)},
 68: {'exam': (40,118,520,740), 'fig': (262,470,508,742)},
 69: {'pres': (40,66,520,262), 'figs': (55,268,500,490), 'qa': (40,505,520,758)},
 70: {'qa': (40,64,520,752)},
 71: {'qa': (40,58,520,562), 'figs': (100,560,480,752)},
 72: {'exam': (40,102,520,618), 'pres': (40,638,520,744)},
 73: {'figs': (45,90,520,265), 'qa': (40,292,520,722)},
 74: {'qa': (40,64,520,475), 'figs': (60,518,520,745)},
 75: {'exam': (40,62,608,332), 'figs': (40,332,520,585), 'pres': (40,630,520,741)},
 76: {'fig': (40,95,608,472), 'qa': (40,490,608,794)},
 77: {'qa': (20,60,610,740), 'fig4': (230,482,375,658), 'fig5': (375,380,525,545), 'fig6': (375,550,525,730)},
}
def main(pdf):
    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(os.path.join(OUT, 'bk*.jpg')): os.remove(f)
    d = pymupdf.open(pdf); z = DPI / 72
    for pg, parts in CROPS.items():
        page = d[pg - 1]
        page.get_pixmap(matrix=pymupdf.Matrix(z, z)).save(os.path.join(OUT, f'bk{pg}.jpg'), jpg_quality=88)
        for k, r in parts.items():
            page.get_pixmap(matrix=pymupdf.Matrix(z, z), clip=pymupdf.Rect(*r)).save(os.path.join(OUT, f'bk{pg}_{k}.jpg'), jpg_quality=88)
    print('wrote', len(glob.glob(os.path.join(OUT, 'bk*.jpg'))), 'images to', OUT)
if __name__ == '__main__': main(sys.argv[1])

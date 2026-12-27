"""Builds the CV (A4 PDF) and the link preview image with headless Chrome.

    python3 application/build.py

    cv.html       -> docs/assets/Mukul_Namagiri_CV.pdf
    og_card.html  -> docs/assets/og-image.jpg

Each CV page is a fixed A4 sheet that hides anything past its edge, so the build
measures both pages first and stops if the text no longer fits.
Needs google-chrome and ImageMagick.
"""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / 'docs/assets'
MEASURE = '''<script>document.fonts.ready.then(() => {
  document.title = [...document.querySelectorAll('.page')].map(p =>
    Math.max(0, Math.ceil(p.querySelector('.foot').getBoundingClientRect().bottom - p.getBoundingClientRect().bottom))).join(',');
});</script></body>'''


def chrome(*args):
    with tempfile.TemporaryDirectory() as tmp:
        return subprocess.run(['google-chrome', '--headless=new', '--disable-gpu', '--hide-scrollbars',
                               f'--user-data-dir={tmp}', '--virtual-time-budget=5000', *map(str, args)],
                              check=True, capture_output=True, text=True).stdout


def cv():
    src = HERE / 'cv.html'
    probe = HERE / '.cv-measure.html'
    probe.write_text(src.read_text().replace('</body>', MEASURE))
    try:
        dom = chrome('--dump-dom', probe.as_uri())
    finally:
        probe.unlink()
    spill = [int(n) for n in re.search(r'<title>([\d,]+)</title>', dom).group(1).split(',')]
    if any(spill):
        sys.exit(f'The CV does not fit: pages run over by {spill} px. Trim the text in cv.html.')
    chrome('--no-pdf-header-footer', f'--print-to-pdf={OUT / "Mukul_Namagiri_CV.pdf"}', src.as_uri())
    print('wrote docs/assets/Mukul_Namagiri_CV.pdf')


def og():
    with tempfile.TemporaryDirectory() as tmp:
        png = Path(tmp) / 'og.png'
        chrome('--window-size=1200,627', f'--screenshot={png}', (HERE / 'og_card.html').as_uri())
        subprocess.run(['convert', str(png), '-quality', '88', str(OUT / 'og-image.jpg')], check=True)
    print('wrote docs/assets/og-image.jpg')


if __name__ == '__main__':
    cv()
    og()

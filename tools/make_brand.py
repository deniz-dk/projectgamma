"""Makes the Ga logo shapes and the app icons in brand/. Run once by hand when the logo changes:

    python3 -m pip install fonttools cairosvg pillow
    python3 tools/make_brand.py /path/to/Archivo-SemiExpanded-ExtraBold.ttf

The font is Archivo at weight 800 and 112% width (semi-expanded), the same face and width the sister sites use
for iR and uV, at the size that matches their height inside the ring.
Get it from Google Fonts: https://fonts.googleapis.com/css2?family=Archivo:wght@800 lists the .ttf address.
The letters are saved as outlines (brand/logo-path.txt), so the logo looks the same everywhere without the web font.
"""
import io, sys, pathlib
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

HERE = pathlib.Path(__file__).resolve().parent.parent
BRAND = HERE / 'brand'
SIZE, CX, BASE = 26, 32, 41.4

def logo_path(font):
    f = TTFont(font); gs = f.getGlyphSet(); cmap = f.getBestCmap(); sc = SIZE / f['head'].unitsPerEm
    def draw(pen, dx):
        x = dx
        for ch in 'Ga':
            g = gs[cmap[ord(ch)]]
            g.draw(TransformPen(pen, (sc, 0, 0, -sc, x, BASE)))
            x += g.width * sc
    bp = BoundsPen(gs); draw(bp, 0)
    x0, _, x1, _ = bp.bounds
    pen = SVGPathPen(gs, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
    draw(pen, CX - (x0 + x1) / 2)
    return pen.getCommands()

sys.path.insert(0, str(HERE))
from build import logo_svg, tile_svg, round_svg, og_svg  # same drawings the site uses

if __name__ == '__main__':
    if len(sys.argv) > 1:
        (BRAND / 'logo-path.txt').write_text(logo_path(sys.argv[1]) + '\n', encoding='utf-8')
    import cairosvg
    path = (BRAND / 'logo-path.txt').read_text(encoding='utf-8').strip()
    def png(svg, w, h, name):
        cairosvg.svg2png(bytestring=svg.encode(), output_width=w, output_height=h, write_to=str(BRAND / name))
    for n, name in [(32, 'favicon-32.png'), (64, 'favicon-64.png')]:
        png(round_svg(path), n, n, name)  # browser tab: round, like the sister sites
    for n, name in [(180, 'apple-touch-icon.png'), (192, 'icon-192.png'), (512, 'icon-512.png')]:
        png(tile_svg(path), n, n, name)  # home-screen icons stay square, as phones crop them
    png(og_svg(path), 1200, 630, 'og-image.png')
    png(logo_svg(path, 1024, 'gmx'), 1024, 1024, 'logo-1024.png')
    print('brand files written to', BRAND)

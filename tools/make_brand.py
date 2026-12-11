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

def shaded(svgfn, path, n, k=1.0):
    """The subtle depth the iR and uV icons have: the mark lit from above (bright top edges, darker undersides,
    a gentle top-to-bottom fall-off) and a soft shadow under it on the dark ground. Drawn at 4x, then scaled down.
    k scales the effect; small favicons get less, so they stay crisp."""
    import io, numpy as np, cairosvg
    from PIL import Image, ImageFilter
    S = n * 4
    def layer(part):
        return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svgfn(path, part).encode(), output_width=S, output_height=S))).convert('RGBA')
    bg, mk = layer('bg'), layer('mark')
    a = np.asarray(mk, dtype=np.float32)[..., 3] / 255
    u = S / 256  # one unit at 256 px
    def shift(arr, dy):
        out = np.zeros_like(arr); d = int(round(dy))
        if d > 0: out[d:] = arr[:-d]
        elif d < 0: out[:d] = arr[-d:]
        else: out[:] = arr
        return out
    def blur(arr, r):
        im = Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))
        return np.asarray(im, dtype=np.float32) / 255
    # soft shadow under the mark, on the ground
    sh = blur(shift(a, 5 * u), 5 * u) * 0.55 * k
    g = np.asarray(bg, dtype=np.float32)
    g[..., :3] *= (1 - sh[..., None])
    # the mark: top-to-bottom fall-off, a lit rim along upward edges, a darker rim along downward edges
    c = np.asarray(mk, dtype=np.float32).copy()
    yy = np.linspace(1.0, 0.0, S, dtype=np.float32)[:, None]
    c[..., :3] *= (0.86 + 0.18 * yy * k + (1 - k) * 0.14)[..., None]
    hi = blur(np.clip(a - shift(a, 2.2 * u), 0, 1), 1.0 * u) * a
    lo = blur(np.clip(a - shift(a, -2.6 * u), 0, 1), 1.2 * u) * a
    c[..., :3] = c[..., :3] + (255 - c[..., :3]) * (0.38 * k * hi)[..., None]
    c[..., :3] *= (1 - 0.42 * k * lo)[..., None]
    c = np.clip(c, 0, 255)
    # put the mark on the shaded ground
    ca = c[..., 3:4] / 255
    out = g.copy()
    out[..., :3] = c[..., :3] * ca + g[..., :3] * (1 - ca)
    out[..., 3] = np.maximum(g[..., 3], c[..., 3])
    return Image.fromarray(out.astype(np.uint8), 'RGBA').resize((n, n), Image.LANCZOS)


if __name__ == '__main__':
    if len(sys.argv) > 1:
        (BRAND / 'logo-path.txt').write_text(logo_path(sys.argv[1]) + '\n', encoding='utf-8')
    import cairosvg
    path = (BRAND / 'logo-path.txt').read_text(encoding='utf-8').strip()
    def png(svg, w, h, name):
        cairosvg.svg2png(bytestring=svg.encode(), output_width=w, output_height=h, write_to=str(BRAND / name))
    for n, name, k in [(32, 'favicon-32.png', 0.5), (64, 'favicon-64.png', 0.65)]:
        shaded(round_svg, path, n, k).save(BRAND / name)  # browser tab: round, like the sister sites
    for n, name in [(180, 'apple-touch-icon.png'), (192, 'icon-192.png'), (512, 'icon-512.png')]:
        shaded(tile_svg, path, n).save(BRAND / name)  # home-screen icons stay square, as phones crop them
    png(og_svg(path), 1200, 630, 'og-image.png')
    png(logo_svg(path, 1024, 'gmx'), 1024, 1024, 'logo-1024.png')
    print('brand files written to', BRAND)

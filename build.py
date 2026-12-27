"""Builds the hosted site (Netlify runs this on every push to main) into deploy/.

    python3 build.py

src/template.html is the page shell. Every file in css/ and js/ is joined into it, in the order listed below.
The Ga logo is drawn from brand/logo-path.txt (the letters as outlines), so it never depends on the web font loading.
"""
import hashlib, json, os, pathlib, re, shutil, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent
SITE = 'https://deniz-dk.github.io/projectgamma'  # GitHub Pages; change to the custom domain once one is attached
ICONS = ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'favicon-32.png', 'favicon-64.png']
CSS = ['base.css', 'nav.css', 'gamma.css', 'med.css', 'qs.css']
JS = ['data.js', 'core.js', 'med.js', 'search.js', 'pages.js', 'qs.js', 'acct.js', 'tabs.js', 'boot.js']
# Accounts (js/acct.js): the Supabase client library, same version as the sister sites. Sign-in is shared with them.
LIB = '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.89.0/dist/umd/supabase.js" crossorigin="anonymous"></script>'
SB_HOST = 'https://bazqlqgoqamqofgzoioq.supabase.co'

# The logo gradient: neon yellow-green, to green, to teal (top left to bottom right)
GRAD = [('0', '#d4ff3a'), ('.55', '#22c55e'), ('1', '#14b8a6')]


def grad(gid):
    stops = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in GRAD)
    return f'<linearGradient id="{gid}" x1="0" y1="0" x2="1" y2="1">{stops}</linearGradient>'


def logo_svg(path, size, gid, cls='logo', label='Project Gamma'):
    """The ring and Ga, same geometry as the iR and uV logos (ring r=28, stroke 5, 64-unit box)."""
    return (f'<svg class="{cls}" width="{size}" height="{size}" viewBox="0 0 64 64" role="img" aria-label="{label}" xmlns="http://www.w3.org/2000/svg">'
            f'<defs>{grad(gid)}</defs><circle cx="32" cy="32" r="28" fill="none" stroke="url(#{gid})" stroke-width="5"/>'
            f'<path d="{path}" fill="url(#{gid})"/></svg>')


def tile_svg(path, part='all'):
    """Home-screen icon: the logo on a square dark tile, like the iR and uV app icons (phones round the corners themselves).
    part='bg' or 'mark' draws one layer alone; tools/make_brand.py adds the shading between them."""
    bg = ('<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#242725"/><stop offset=".5" stop-color="#151716"/><stop offset="1" stop-color="#0b0d0c"/></linearGradient>'
          '<rect width="64" height="64" fill="url(#bg)"/>')
    mark = ('<g transform="translate(32 32) scale(.8) translate(-32 -32)">'
            '<circle cx="32" cy="32" r="27.6" fill="none" stroke="url(#t)" stroke-width="6.2"/>'
            f'<path d="{path}" fill="url(#t)" stroke="url(#t)" stroke-width=".5" stroke-linejoin="round"/></g>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">'
            f'<defs>{grad("t")}</defs>' + (bg if part != 'mark' else '') + (mark if part != 'bg' else '') + '</svg>')


def round_svg(path, part='all'):
    """Browser-tab favicon: a round badge like the iR and uV favicons. Thick ring out to the edge, dark inside, clear corners."""
    bg = '<circle cx="32" cy="32" r="30" fill="#0b0d0c"/>'
    mark = ('<circle cx="32" cy="32" r="28.6" fill="none" stroke="url(#r)" stroke-width="6.4"/>'
            f'<path d="{path}" fill="url(#r)" stroke="url(#r)" stroke-width=".6" stroke-linejoin="round"/>')
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">'
            f'<defs>{grad("r")}</defs>' + (bg if part != 'mark' else '') + (mark if part != 'bg' else '') + '</svg>')


def og_svg(path):
    """Link preview picture (1200 x 630): the logo glowing on a dark field."""
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">'
            f'<defs>{grad("o")}<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#22c55e" stop-opacity=".28"/>'
            '<stop offset="1" stop-color="#22c55e" stop-opacity="0"/></radialGradient></defs>'
            '<rect width="1200" height="630" fill="#0b0d0c"/><circle cx="600" cy="315" r="300" fill="url(#glow)"/>'
            '<g transform="translate(600 315) scale(6.2) translate(-32 -32)">'
            '<circle cx="32" cy="32" r="28" fill="none" stroke="url(#o)" stroke-width="5"/>'
            f'<path d="{path}" fill="url(#o)"/></g></svg>')


def main():
    path = (HERE / 'brand' / 'logo-path.txt').read_text(encoding='utf-8').strip()
    s = (HERE / 'src' / 'template.html').read_text(encoding='utf-8')
    css = '\n'.join((HERE / 'css' / n).read_text(encoding='utf-8') for n in CSS)
    js = f'const GM_PATH = {json.dumps(path)};\nconst GM_GRAD = {json.dumps(GRAD)};\n'
    # The light index of the notes (subjects, blocks, weeks, lectures); each block's notes load on their own from med/<block>/
    med = HERE / 'content' / 'med'
    cat = json.loads((med / 'catalog.json').read_text(encoding='utf-8')) if (med / 'catalog.json').exists() else {'subjects': []}
    js += 'const GM_MED_CATALOG = ' + json.dumps(cat, ensure_ascii=False, separators=(',', ':')) + ';\n'
    js += '\n'.join((HERE / 'js' / n).read_text(encoding='utf-8') for n in JS)
    # Catch a broken script before it goes live
    tmp = HERE / 'deploy' / '.check.js'
    tmp.parent.mkdir(exist_ok=True)
    tmp.write_text(js, encoding='utf-8')
    try:
        subprocess.run(['node', '--check', str(tmp)], check=True)
    except FileNotFoundError:
        print('build: node not found, skipped the script check')
    finally:
        tmp.unlink(missing_ok=True)
    # Question Suite: the live site never carries questions (they load from the database behind the login).
    # A private preview can embed a sample: QS_DEMO=/path/to/sample.json python3 build.py (never for a public deploy).
    demo = ''
    if os.environ.get('QS_DEMO'):
        sample = json.loads(pathlib.Path(os.environ['QS_DEMO']).read_text(encoding='utf-8'))
        demo = '<script>const GM_QS_DEMO = ' + json.dumps(sample, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';</script>\n'
        print(f'build: PREVIEW build with {len(sample)} sample questions embedded. Do not publish this deploy/ folder.')
    rep = {'{{CSS}}': css, '{{JS}}': js, '{{SITE}}': SITE, '{{SUPABASE_LIB}}': LIB, '{{QS_DEMO}}': demo,
           '{{BGLOGO}}': logo_svg(path, 980, 'gmbg', 'bglogo', ''),
           '{{LOGO36}}': logo_svg(path, 36, 'gms1')}
    for k, v in rep.items():
        if k not in s:
            sys.exit(f'build: {k} is missing from src/template.html')
        s = s.replace(k, v)
    out = HERE / 'deploy'
    out.mkdir(exist_ok=True)
    # Icons are published under names that carry a hash of their contents, so a phone that saved an
    # older icon (iOS keeps home-screen icons by address) has to fetch the new one.
    icon = {}
    for n in ICONS:
        f = HERE / 'brand' / n
        if f.exists():
            h = hashlib.sha256(f.read_bytes()).hexdigest()[:8]
            icon[n] = n.replace('.png', f'-{h}.png')
            shutil.copy(f, out / icon[n])
            s = s.replace(f'href="{n}"', f'href="{icon[n]}"')
    # The page's own version: a hash of the page, written into it and into version.txt. js/boot.js compares the two,
    # so a saved copy (the home-screen app keeps one) reloads itself once a newer version is live.
    build = hashlib.sha256(s.encode()).hexdigest()[:12]
    s = s.replace('{{BUILD}}', build)
    (out / 'index.html').write_text(s, encoding='utf-8')
    # Each block's notes bundle and slide pictures
    shutil.rmtree(out / 'med', ignore_errors=True)
    for sub in cat['subjects']:
        for c in sub['courses']:
            src = med / c['id']
            try:
                subprocess.run(['node', '--check', str(src / 'bundle.js')], check=True)
            except FileNotFoundError:
                pass
            shutil.copytree(src, out / 'med' / c['id'])
            # Gamma's own additions (overlay/med/<block>/): extra slide pictures and visuals to hide, kept apart from
            # the imported notes so a MedNotes re-import leaves them alone. js/med.js merges them in when the block loads.
            ov = HERE / 'overlay' / 'med' / c['id']
            if (ov / 'overlay.json').exists():
                r = subprocess.run(['node', str(HERE / 'tools' / 'check_overlay.js'), str(src / 'bundle.js'), str(ov / 'overlay.json')], capture_output=True, text=True)
                if r.returncode:
                    sys.exit(f'build: the overlay for {c["id"]} no longer matches its notes\n' + r.stdout + r.stderr)
                if (ov / 'img').exists():
                    shutil.copytree(ov / 'img', out / 'med' / c['id'] / 'img', dirs_exist_ok=True)
                o = json.loads((ov / 'overlay.json').read_text(encoding='utf-8'))
                bf = out / 'med' / c['id'] / 'bundle.js'
                bf.write_text('(self.GM_MED_OV=self.GM_MED_OV||{})[' + json.dumps(c['id']) + ']=' + json.dumps(o, ensure_ascii=False, separators=(',', ':')) + ';\n' + bf.read_text(encoding='utf-8'), encoding='utf-8')

    # One inline script, allowed by its hash. The policy starts as Report-Only, as on the sister sites:
    # once the browser console shows no Content-Security-Policy reports, rename the header to Content-Security-Policy.
    scripts = re.findall(r'<script>(.*?)</script>', s, re.S)
    hashes = ' '.join("'sha256-" + __import__('base64').b64encode(hashlib.sha256(x.encode()).digest()).decode() + "'" for x in scripts)
    csp = (f"default-src 'self'; script-src 'self' https://cdn.jsdelivr.net {hashes}; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
           "font-src https://fonts.gstatic.com; img-src 'self' data: https:; "
           f"connect-src 'self' {SB_HOST} {SB_HOST.replace('https://', 'wss://')}; manifest-src 'self'; "
           "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'")
    (out / '_headers').write_text('/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n'
                                  '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()\n'
                                  '  Strict-Transport-Security: max-age=31536000; includeSubDomains\n'
                                  '  Content-Security-Policy-Report-Only: ' + csp + '\n')
    (out / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n')
    (out / 'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{SITE}/</loc></url></urlset>\n')
    for n in ['og-image.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'favicon-32.png', 'favicon-64.png']:
        if (HERE / 'brand' / n).exists():
            shutil.copy(HERE / 'brand' / n, out / n)
    # Text of every block's notes, for searching inside them
    r = subprocess.run(['node', str(HERE / 'tools' / 'build_search.js'), str(HERE / 'content' / 'med'), str(out / 'med' / 'search.json')], capture_output=True, text=True)
    if r.returncode:
        sys.exit('build: the search index failed\n' + r.stderr)
    print(r.stdout.strip())
    (out / 'site.webmanifest').write_text(json.dumps({
        'name': 'Project Gamma', 'short_name': 'Gamma', 'start_url': './', 'display': 'standalone',
        'background_color': '#0D0D0F', 'theme_color': '#0D0D0F',
        'icons': [{'src': icon.get('icon-192.png', 'icon-192.png'), 'sizes': '192x192', 'type': 'image/png'},
                  {'src': icon.get('icon-512.png', 'icon-512.png'), 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]}, indent=2))
    (out / 'version.txt').write_text(build + '\n', encoding='utf-8')
    print('built', out / 'index.html', len(s))


if __name__ == '__main__':
    main()

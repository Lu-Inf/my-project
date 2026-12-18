"""Render the Flask templates for the standalone, browser-only demo."""
import json
import re
from pathlib import Path
from shutil import copytree, copyfile

from app import app
from patterns.strategy import GRAPH, Fastest, RoutePlanner, Shortest

ROOT = Path(__file__).resolve().parent
DOCS = ROOT / 'docs'
PAGES = ('dashboard', 'inventory', 'shipments', 'routes')


def build():
    static = DOCS / 'static'
    copytree(ROOT / 'static', static, dirs_exist_ok=True)
    copyfile(ROOT / 'demo.js', static / 'demo.js')
    live = static / 'live.js'
    live.write_text(live.read_text(encoding='utf-8')
                    .replace('await fetch(', 'await demoRequest(')
                    .replace('● Live sync', '● Browser demo'), encoding='utf-8')
    seed = {'shipments': [], 'events': []}
    # Always export the known demonstration stock, never the local runtime data.
    quantities = [(1, 1, 120), (1, 2, 340), (2, 1, 75), (2, 3, 90), (3, 2, 180)]
    warehouse = {1: 'Almaty Hub', 2: 'Astana Hub', 3: 'Shymkent Hub'}
    product = {1: 'Electronics', 2: 'Packaging', 3: 'Spare parts'}
    seed['warehouses'] = [{'id': k, 'name': v} for k, v in warehouse.items()]
    seed['products'] = [{'id': k, 'name': v} for k, v in product.items()]
    seed['stock'] = [{'warehouse': warehouse[w], 'product': product[p], 'qty': q}
                     for w, p, q in quantities]
    routes = {}
    for a in GRAPH:
        for b in GRAPH:
            if a == b:
                continue
            for key, strategy in [('shortest', Shortest()), ('fastest', Fastest())]:
                route, km, hours = RoutePlanner(strategy).plan(a, b)
                routes[f'{a}|{b}|{key}'] = dict(route=route, km=km, hours=hours)
    (static / 'demo-data.js').write_text(
        'const demoSeed = ' + json.dumps(seed, ensure_ascii=False, indent=2) + ';\n'
        + 'const demoRoutes = ' + json.dumps(routes, ensure_ascii=False, indent=2) + ';\n',
        encoding='utf-8',
    )
    with app.test_request_context():
        from flask import render_template
        for page in PAGES:
            html = render_template(page + '.html', page=page, cities=sorted(GRAPH), **seed)
            html = re.sub(r'href="/(dashboard|inventory|shipments|routes)?"',
                          lambda m: 'href="' + (m[1] if m[1] and m[1] != 'dashboard' else 'index') + '.html"', html)
            html = html.replace('"/static/', '"static/').replace('● Live sync', '● Browser demo')
            html = html.replace('<div class="content">', '<div class="content"><p class="notice">Interactive demo. Changes stay in this browser.</p><p id="feedback" class="notice" role="status" hidden></p>')
            html = html.replace('<script src="static/live.js">',
                                '<script src="static/demo-data.js"></script><script src="static/demo.js"></script><script src="static/live.js">')
            html = '\n'.join(line.rstrip() for line in html.splitlines()) + '\n'
            (DOCS / ('index' if page == 'dashboard' else page)).with_suffix('.html').write_text(html, encoding='utf-8')
    (DOCS / '.nojekyll').touch()


if __name__ == '__main__':
    build()

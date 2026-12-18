from secrets import token_hex
from flask import Flask, render_template, request, redirect, url_for, flash, jsonify
from patterns.facade import LogisticsFacade
from patterns.strategy import GRAPH, RoutePlanner, Shortest, Fastest
app=Flask(__name__); app.secret_key=token_hex(32); service=LogisticsFacade()
def init():
    with service.db.connect() as c:
        c.executescript('''CREATE TABLE IF NOT EXISTS warehouses(id INTEGER PRIMARY KEY,name TEXT UNIQUE);
CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY,name TEXT UNIQUE);
CREATE TABLE IF NOT EXISTS stock(warehouse INTEGER REFERENCES warehouses(id),product INTEGER REFERENCES products(id),qty INTEGER CHECK(qty>=0),PRIMARY KEY(warehouse,product));
CREATE TABLE IF NOT EXISTS shipments(id INTEGER PRIMARY KEY,origin TEXT,destination TEXT,mode TEXT,route TEXT,km INTEGER,hours INTEGER,cost REAL,status TEXT);
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY,message TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS seed(id INTEGER PRIMARY KEY);''')
        if not c.execute('SELECT 1 FROM seed').fetchone():
            c.executemany('INSERT INTO warehouses VALUES (?,?)',[(1,'Almaty Hub'),(2,'Astana Hub'),(3,'Shymkent Hub')]); c.executemany('INSERT INTO products VALUES (?,?)',[(1,'Electronics'),(2,'Packaging'),(3,'Spare parts')]); c.executemany('INSERT INTO stock VALUES (?,?,?)',[(1,1,120),(1,2,340),(2,1,75),(2,3,90),(3,2,180)]); c.execute('INSERT INTO seed VALUES (1)')
init()
def data():
    with service.db.connect() as c:
        return {k:[dict(r) for r in c.execute(sql)] for k,sql in {'warehouses':'SELECT * FROM warehouses','products':'SELECT * FROM products','stock':'SELECT w.name warehouse,p.name product,s.qty FROM stock s JOIN warehouses w ON w.id=s.warehouse JOIN products p ON p.id=s.product ORDER BY w.name,p.name','shipments':'SELECT * FROM shipments ORDER BY id DESC','events':'SELECT * FROM events ORDER BY id DESC LIMIT 15'}.items()}
@app.get('/')
@app.get('/<page>')
def index(page='dashboard'):
    if page not in ['dashboard','inventory','shipments','routes']: return 'Not found',404
    return render_template(page+'.html',page=page,cities=sorted(GRAPH),**data())
@app.get('/api/status')
def status(): return jsonify(data())
@app.post('/operation')
def operation():
    try:
        f=request.form; service.operation(f['kind'],int(f['warehouse']),int(f['product']),int(f['qty']),int(f['target'])); flash('Stock updated')
    except (ValueError,KeyError, __import__('sqlite3').IntegrityError) as e: flash(str(e))
    return redirect(url_for('index',page='inventory'))
@app.post('/shipment')
def shipment():
    try:
        f=request.form; service.shipment(f['origin'],f['destination'],f['mode'],f['strategy']); flash('Shipment created')
    except (ValueError,KeyError) as e: flash(str(e))
    return redirect(url_for('index',page='shipments'))
@app.post('/advance/<int:id>')
def advance(id):
    try: service.advance(id)
    except ValueError as e: flash(str(e))
    return redirect(url_for('index',page='shipments'))
@app.get('/api/route')
def route():
    try:
        path,km,h=RoutePlanner({'shortest':Shortest,'fastest':Fastest}[request.args['strategy']]()).plan(request.args['origin'],request.args['destination']); return jsonify(route=path,km=km,hours=h)
    except (ValueError,KeyError) as e: return jsonify(error=str(e)),400
if __name__=='__main__': app.run(debug=False)

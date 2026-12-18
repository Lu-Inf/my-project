from .singleton import Database
from .observer import EventPublisher, AuditObserver
from .command import Receive, Dispatch, Transfer
from .factory import RoadCreator, AirCreator
from .strategy import RoutePlanner, Shortest, Fastest
from .state import ShipmentState
class LogisticsFacade:
    def __init__(self):
        self.db=Database(); self.events=EventPublisher(); self.events.subscribe(AuditObserver())
    def operation(self,kind,w,p,q,target):
        if q<=0: raise ValueError('Quantity must be positive')
        with self.db.connect() as c:
            c.execute('BEGIN IMMEDIATE')
            cmd=Transfer(w,p,q,target) if kind=='transfer' else {'receive':Receive,'dispatch':Dispatch}[kind](w,p,q)
            cmd.execute(c); self.events.notify(c,f'{kind.title()}: {q} units of product #{p}, warehouse #{w}'+(f' → #{target}' if kind=='transfer' else ''))
    def shipment(self,start,end,mode,strategy):
        delivery={'Road':RoadCreator,'Air':AirCreator}[mode]().create()
        route,km,h=RoutePlanner({'shortest':Shortest,'fastest':Fastest}[strategy]()).plan(start,end)
        with self.db.connect() as c:
            cur=c.execute('INSERT INTO shipments(origin,destination,mode,route,km,hours,cost,status) VALUES (?,?,?,?,?,?,?,?)',(start,end,delivery.name,route,km,h,round(km*delivery.rate,2),'Pending'))
            self.events.notify(c,f'Shipment #{cur.lastrowid} created')
    def advance(self,id):
        with self.db.connect() as c:
            c.execute('BEGIN IMMEDIATE'); row=c.execute('SELECT status FROM shipments WHERE id=?',(id,)).fetchone()
            if not row: raise ValueError('Shipment not found')
            status=ShipmentState().advance(row['status']); c.execute('UPDATE shipments SET status=? WHERE id=?',(status,id)); self.events.notify(c,f'Shipment #{id}: {status}')

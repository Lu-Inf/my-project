class StockCommand:
    def execute(self, c): raise NotImplementedError
class Receive(StockCommand):
    def __init__(self,w,p,q): self.w,self.p,self.q=w,p,q
    def execute(self,c):
        c.execute('INSERT INTO stock VALUES (?,?,?) ON CONFLICT(warehouse,product) DO UPDATE SET qty=qty+excluded.qty',(self.w,self.p,self.q))
class Dispatch(Receive):
    def execute(self,c):
        result=c.execute('UPDATE stock SET qty=qty-? WHERE warehouse=? AND product=? AND qty>=?',(self.q,self.w,self.p,self.q))
        if result.rowcount!=1: raise ValueError('Insufficient stock')
class Transfer(Receive):
    def __init__(self,w,p,q,target): super().__init__(w,p,q); self.target=target
    def execute(self,c):
        if self.w==self.target: raise ValueError('Choose different warehouses')
        Dispatch(self.w,self.p,self.q).execute(c)
        Receive(self.target,self.p,self.q).execute(c)

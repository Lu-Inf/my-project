import unittest,tempfile
from pathlib import Path
from app import app,service,init
class TestLogistics(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory(); self.old=service.db.path; service.db.path=Path(self.tmp.name)/'test.db'; init(); self.client=app.test_client()
    def tearDown(self):
        service.db.path=self.old; self.tmp.cleanup()
    def test_pages(self):
        for p in ['/','/inventory','/shipments','/routes','/api/status']: self.assertEqual(self.client.get(p).status_code,200)
    def test_transfer(self):
        service.operation('transfer',1,1,10,2)
        with service.db.connect() as c: self.assertEqual(c.execute('SELECT qty FROM stock WHERE warehouse=2 AND product=1').fetchone()[0],85)
        with self.assertRaises(ValueError): service.operation('transfer',1,1,999,2)
    def test_shipment(self):
        service.shipment('Almaty','Astana','Road','fastest')
        for _ in range(3): service.advance(1)
        with self.assertRaises(ValueError): service.advance(1)
    def test_route(self):
        self.assertEqual(self.client.get('/api/route?origin=Almaty&destination=Astana&strategy=fastest').json['hours'],14)
if __name__=='__main__': unittest.main()

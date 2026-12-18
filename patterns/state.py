class Pending:
    next_status='Packed'
class Packed:
    next_status='In transit'
class InTransit:
    next_status='Delivered'
class Delivered:
    next_status=None
class ShipmentState:
    states={'Pending':Pending,'Packed':Packed,'In transit':InTransit,'Delivered':Delivered}
    def advance(self,status):
        nxt=self.states[status]().next_status
        if nxt is None: raise ValueError('Shipment already delivered')
        return nxt

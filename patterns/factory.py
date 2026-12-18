from abc import ABC, abstractmethod
class DeliveryCreator(ABC):
    @abstractmethod
    def create(self): pass
class RoadCreator(DeliveryCreator):
    def create(self): return RoadDelivery()
class AirCreator(DeliveryCreator):
    def create(self): return AirDelivery()
class RoadDelivery:
    name='Road'; rate=0.8
class AirDelivery:
    name='Air'; rate=2.5

class EventPublisher:
    def __init__(self): self.observers = []
    def subscribe(self, observer): self.observers.append(observer)
    def notify(self, connection, message):
        for observer in self.observers: observer.update(connection, message)
class AuditObserver:
    def update(self, connection, message):
        connection.execute('INSERT INTO events(message) VALUES (?)', (message,))

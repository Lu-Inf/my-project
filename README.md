# LogiFlow Pro

## Distributed Logistics and Warehouse Management System

LogiFlow Pro is a web-based logistics and warehouse management system developed using Python and Flask. The project combines inventory management, warehouse operations, shipment tracking, and route optimization in a single platform.

The main goal of the project is to simplify logistics operations and demonstrate the practical implementation of seven software design patterns.

## Video Demonstration

[Watch the project demonstration on YouTube](https://youtu.be/YY4BGUJui_U?feature=shared)

## Main Features

- Dashboard with logistics statistics and recent activity.
- Inventory synchronization between multiple warehouses.
- Receiving, dispatching, and transferring products.
- Shipment creation and tracking.
- Road and air transportation options.
- Shortest and fastest route optimization using Dijkstra's algorithm.
- Automatic data updates every three seconds.
- Interactive route visualization.

## Design Patterns

| Pattern | Category | Implementation |
|---|---|---|
| Singleton | Creational | Shared database management object |
| Factory Method | Creational | Creation of road and air delivery objects |
| Facade | Structural | Coordination of system components |
| Command | Behavioral | Warehouse operations |
| Strategy | Behavioral | Route optimization |
| Observer | Behavioral | Event notifications and activity logging |
| State | Behavioral | Shipment status management |

Each design pattern is implemented in a separate Python file to improve code readability, maintainability, and flexibility.

## Technologies Used

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript
- SVG

## Project Structure

```text
logistics_pro/
├── app.py
├── patterns/
│   ├── singleton.py
│   ├── factory.py
│   ├── facade.py
│   ├── command.py
│   ├── strategy.py
│   ├── observer.py
│   └── state.py
├── templates/
├── static/
├── requirements.txt
└── README.md
```

## Installation and Running

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Run the Flask application:

```bash
python app.py
```

Open the application in your browser:

http://127.0.0.1:5000

The SQLite database is initialized automatically when the application starts.

## Project Purpose

This project was developed for educational purposes to demonstrate object-oriented programming, web development, software architecture, and the practical use of design patterns.

LogiFlow Pro simulates distributed warehouse management using a shared SQLite database and predefined transportation routes.

## Future Improvements

- Real-time GPS tracking.
- User authentication and authorization.
- Integration with external map services.
- Additional transportation methods.
- Fully distributed database architecture.
- Advanced logistics analytics.

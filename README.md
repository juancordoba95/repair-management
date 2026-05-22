# Repair Management System

REST API backend for managing technical repair shop operations — clients, equipment, and repair orders with full lifecycle tracking.

## Tech Stack

**Backend:** Java · Spring Boot · Spring Data JPA · Hibernate · MySQL  
**Frontend:** React  
**Build:** Maven

## Features

- Full CRUD for repair orders, clients, and equipment
- Repair lifecycle tracking via status enum
- Diagnostic notes, estimated costs, and delivery date management
- Many-to-One relationships between repairs, clients, and equipment
- DTO-based API responses — entities never exposed directly
- Standardized HTTP responses using `ResponseEntity`

## Project Structure

src/main/java/com/taller/taller_api/
├── controller/    # REST endpoints
├── service/       # Business logic
├── repository/    # Data access (JPA)
├── dto/           # Request/response objects
└── model/         # JPA entities

## Getting Started

### Prerequisites

- Java 17+
- MySQL 8+
- Maven 3.8+

### Setup

1. Clone the repository
```bash
git clone https://github.com/tuusuario/repair-management.git
cd repair-management
```

2. Create the database
```sql
CREATE DATABASE taller_db;
```

3. Configure your credentials in `src/main/resources/application.properties`
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/taller_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

4. Run the application
```bash
mvn spring-boot:run
```

API available at `http://localhost:8080`

## API Endpoints

### Customers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers` | List all customers |
| GET | `/api/customers/{id}` | Get customer by ID |
| POST | `/api/customers` | Create new customer |
| PUT | `/api/customers/{id}` | Update customer |
| DELETE | `/api/customers/{id}` | Delete customer |

### Equipment

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/equipments` | List all equipment |
| GET | `/api/equipments/{id}` | Get equipment by ID |
| POST | `/api/equipments` | Register equipment |
| PUT | `/api/equipments/{id}` | Update equipment |
| DELETE | `/api/equipments/{id}` | Delete equipment |

### Repairs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/repairs` | List all repairs |
| GET | `/api/repairs/{id}` | Get repair by ID |
| POST | `/api/repairs` | Create new repair |
| PUT | `/api/repairs/{id}` | Update repair |
| DELETE | `/api/repairs/{id}` | Delete repair |

## Data Model

## Author

**Tu Nombre**  
Java Backend Developer  
[LinkedIn](https://linkedin.com/in/juan cordoba95) · [GitHub](https://github.com/juancordoba95)
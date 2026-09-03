# Expense Tracker Dashboard

A simple full-stack web application for tracking income and expenses in one place.

I built this project to practice building a complete application using **React.js, Spring Boot, and MySQL**, including REST APIs, database operations, CRUD functionality, and dashboard analytics.

## Features

* View total income, expenses, and balance
* Add income and expense transactions
* Edit existing transactions
* Delete transactions
* Search transactions
* Filter transactions by type, category, and month
* View recent transactions
* Monthly income and expense overview
* Spending by category chart
* Basic financial analytics
* Responsive dashboard

## Tech Stack

### Frontend

* React.js
* JavaScript
* Vite
* Axios
* Recharts
* CSS

### Backend

* Java
* Spring Boot
* Spring Data JPA
* REST APIs
* Maven

### Database

* MySQL

### Tools

* Git
* GitHub
* IntelliJ IDEA
* MySQL Workbench
* Postman

## Project Structure

```text
expense-tracker-dashboard/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## How It Works

The application follows a simple full-stack architecture:

```text
React.js Frontend
       ↓
Spring Boot REST API
       ↓
Spring Data JPA
       ↓
MySQL Database
```

The React frontend sends requests to the Spring Boot backend. The backend handles the business logic and communicates with MySQL to store and retrieve transaction data.

## API Endpoints

| Method | Endpoint                 | Description                      |
| ------ | ------------------------ | -------------------------------- |
| GET    | `/api/health`            | Check whether the API is running |
| GET    | `/api/transactions`      | Get all transactions             |
| POST   | `/api/transactions`      | Add a transaction                |
| PUT    | `/api/transactions/{id}` | Update a transaction             |
| DELETE | `/api/transactions/{id}` | Delete a transaction             |
| GET    | `/api/dashboard/summary` | Get dashboard summary data       |

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/kandikatladivya17/expense-tracker-dashboard.git
cd expense-tracker-dashboard
```

### 2. Set Up MySQL

Create the database in MySQL:

```sql
CREATE DATABASE expense_tracker;
```

Make sure MySQL is running on your computer.

### 3. Configure the Backend

Open:

```text
backend/src/main/resources/application.properties
```

The application uses environment variables for the database credentials:

```properties
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}
```

Set your MySQL credentials in your local environment before starting the backend.

### 4. Run the Backend

Open the `backend` project in IntelliJ IDEA and run:

```text
ExpenseTrackerApplication.java
```

The backend will run on:

```text
http://localhost:8082
```

### 5. Run the Frontend

Open a terminal inside the `frontend` folder:

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Screenshots

Add screenshots of the dashboard here after pushing the project to GitHub.

For example:

```text
Dashboard
Transactions
Analytics
```

## What I Learned

While building this project, I practiced:

* Building REST APIs with Spring Boot
* Connecting Spring Boot with MySQL
* Using Spring Data JPA for database operations
* Building reusable React components
* Connecting a React frontend with a backend API
* Implementing CRUD operations
* Creating dashboard charts and analytics
* Using Git and GitHub for version control

## Future Improvements

Some features that could be added in the future:

* User authentication
* Budget tracking
* Export transactions to CSV/PDF
* More detailed financial reports
* Cloud deployment

## Author

**Divya Kandikatla**

MS in Computer Science | Full Stack Developer

Built as a full-stack learning  project.

# Thesis Management System

A full-stack web application to manage **PhD theses, committees, meetings, and reports**.

The system helps doctoral schools manage the lifecycle of PhD theses including committee composition, meeting tracking, and thesis progress monitoring.

---

# Tech Stack

## Backend

* Java 17
* Spring Boot
* Spring Data JPA
* PostgreSQL

## Frontend

* Angular
* Angular Material
* ngx-charts

## Infrastructure

* Docker
* Docker Compose

---

# Project Structure

```
thesis-management-system
│
├── docker-compose.yml
│
├── thesis-management-api      # Spring Boot backend
│
└── thesis-management-ui       # Angular frontend
```

---

# Features

* Manage PhD theses
* Manage users (Doctorant, Supervisor, Admin)
* Manage thesis committees
* Track committee meetings
* Generate structured meeting reports
* Dashboard with statistics and charts
* Upload and generate PDF reports

---

# Running the Application

There are **two ways to run the application**:

1. Local development (recommended for development)
2. Docker (recommended for production or quick testing)

---

# Local Development (Recommended)

Running the application locally is **much faster for development**.
Docker is useful for deployment but can slow down development workflows.

## Prerequisites

Install:

* Java 17
* Node.js
* PostgreSQL
* Maven

---

## Start the Database

Create a PostgreSQL database:

```
thesisdb
```

Default credentials used in the project:

```
username: postgres
password: postgres
```

---

## Start the Backend

Navigate to the backend folder:

```
cd thesis-management-api
```

Run the application:

```
mvn spring-boot:run
```

Backend will start on:

```
http://localhost:8080
```

---

## Start the Frontend

Navigate to the frontend folder:

```
cd thesis-management-ui
```

Install dependencies:

```
npm install
```

Run Angular:

```
ng serve
```

Frontend will start on:

```
http://localhost:4200
```

---

# Running with Docker

Docker is useful when you want to run the **entire stack quickly without installing dependencies**.

## Prerequisites

Install:

* Docker
* Docker Compose

Docker installation guide:
https://docs.docker.com/get-docker/

---

## Build and start the containers

From the root project folder:

```
docker compose up --build
```

This will start:

* PostgreSQL database
* Spring Boot backend
* Angular frontend

---

# Access the Application

Frontend

```
http://localhost:4200
```

Backend API

```
http://localhost:8080
```

Example endpoint

```
http://localhost:8080/api/theses
```

---

# Stop the Application

```
docker compose down
```

Remove database volume:

```
docker compose down -v
```

---

# Database Initialization

The database is automatically populated using:

```
src/main/resources/data.sql
```

This file inserts sample data for:

* users
* theses
* committees
* meetings
* reports

---

# Example API Endpoints

Get all theses

```
GET /api/theses
```

Get dashboard statistics

```
GET /api/dashboard/totals
```



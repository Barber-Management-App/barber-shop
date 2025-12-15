# Barber Shop — Barber Management Application

A full-stack barber shop management application (frontend + backend) for scheduling, client management, services, and basic reporting. This repository contains two main parts:
- barber_shop_back — backend (Java)
- barber_shop_front — frontend (TypeScript, HTML, SCSS)

This README is a template and starter guide. Replace the placeholders and example commands with the actual build/run commands and values used in your project.

---

## Table of Contents
- Project Overview
- Key Features
- Tech Stack
- Architecture
- Prerequisites
- Local Setup
  - Backend
  - Frontend
  - Database
- Environment variables
- Running with Docker (optional)
- Testing
- Deployment notes
- Contributing
- License
- Contact

---

## Project Overview
Barber Shop is a web application to help barbershops manage appointments, clients, services, staff, and simple reports. It is organized as a separate frontend and backend to allow independent development and deployment.

---

## Key Features
- Appointment scheduling and calendar view
- Client management (profiles, history)
- Service management (prices, durations)
- Staff management and availability
- Role-based access (admin, barber, receptionist — if applicable)
- Basic reporting (daily/weekly bookings, revenue)
- RESTful API for frontend-backend communication

---

## Tech Stack
- Backend: Java/SpringBoot (see barber_shop_back/)
- Frontend: Angular/TypeScript (see barber_shop_front/)
- Database: MySQL

Notes:
- The language composition indicates Java for backend and Angular for the frontend. Update this section to list frameworks used (e.g., Spring Boot, Quarkus, Micronaut, Angular, React, Vue) when you confirm them.

---

## Architecture
- Frontend (SPA) communicates with the backend via REST (JSON). The frontend code lives in barber_shop_front/.
- Backend exposes REST endpoints and handles business logic, database persistence, and authentication. The backend code lives in barber_shop_back/.
- The database stores users, clients, appointments, services, and staff.

---

## Prerequisites
- Node.js (>= 20 or current LTS) and npm/yarn for frontend
- Java (JDK 21+ or the version your project requires) for backend
- Maven for back/end project dependencies management
- A relational database (MySQL)

---

## Local Setup

General note: replace placeholder commands below with the project's actual build/run commands.

### Backend (barber_shop_back)
1. Open a terminal and change directory:
   cd barber_shop_back

2. Install/build and run in every micro-service:
   - Like we're using Maven wrapper:
     ./mvnw spring-boot:run
     java -jar target/<your-backend-jar>.jar

3. Backend should start on a configured port (e.g., 8080). Check config/application.properties or environment variables for the actual port.

4. API docs (if available): e.g., /swagger-ui.html, /v3/api-docs — update paths according to your backend.

### Frontend (barber_shop_front)
1. Open a terminal and change directory:
   cd barber_shop_front

2. Install dependencies:
   npm install

3. Run the dev server:
   npm run start

4. Build for production:
   npm run build

5. By default, the dev server typically runs on localhost:4200

---

## Testing
- Backend: run unit/integration tests
  mvn test

- Frontend: run frontend tests
  npm run test

---

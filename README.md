# Product Catalog & Stock Management System

A full-stack web application for product inventory management and real-time stock tracking, built with **Java Spring Boot** on the backend and **Next.js** with **Tailwind CSS** on the frontend.

---

## 🚀 Features

- **RESTful API**: Clean REST API architecture for managing products (CRUD operations).
- **Stock Alert Indicators**: Dynamic UI badges reflecting real-time stock levels (e.g., low-stock warnings for items with 5 or fewer units).
- **In-Memory Database**: Pre-configured H2 Database with automatic schema creation and mock seed data on startup.
- **Global CORS Configuration**: Secure client-server communication between Next.js (`http://localhost:3000`) and Spring Boot (`http://localhost:8080`).
- **Responsive UI**: Sleek and modern dashboard built with Next.js (App Router), TypeScript, and Tailwind CSS.

---

## 🛠️ Tech Stack

### Backend
- **Java 17+**
- **Spring Boot 3.x**
- **Spring Data JPA & Hibernate**
- **H2 Database** (In-Memory)
- **Lombok**
- **Maven**

### Frontend
- **Next.js 14+** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**

---

## 📁 Project Structure

```text
product-catalog/
├── product-catalog-backend/    # Spring Boot REST API
│   ├── src/main/java/com/example/productcatalog/
│   │   ├── config/             # Global CORS Configuration
│   │   ├── controller/         # REST Controllers
│   │   ├── model/              # JPA Entities (Product)
│   │   └── repository/         # Spring Data JPA Repositories
│   └── src/main/resources/
│       └── application.properties
└── product-catalog-frontend/   # Next.js Application
    ├── src/
    │   └── app/
    │       ├── layout.tsx
    │       └── page.tsx        # Product catalog dashboard
    └── package.json
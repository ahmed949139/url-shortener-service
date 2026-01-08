# URL Shortener Web Application

A full-stack URL shortening service that allows users to create short URLs, shareable links, track their performance, and manage them via a dashboard.

## ✅ Built with

* Backend: Node.js + TypeScript + Express
* Frontend: React + TypeScript + Tailwind CSS
* Database: PostgreSQL + Prisma ORM
* Auth: JWT
* Package Manager: Yarn
* Dev Tools: Docker, pgAdmin

---

## ✅ Prerequisites

Make sure you have installed:

* Node.js ≥ 18
* Yarn
* Docker & Docker Compose

---

## Features

### ✅ Authentication

* User registration & login
* Secure password hashing (bcrypt)
* JWT-based authentication
* Protected dashboard routes

### ✅ URL Shortening

* Generate unique short codes (6–8 chars)
* Display full shortened URL
* Copy-to-clipboard support

### ✅ Redirection & Tracking

* Redirect short URLs to original URLs
* Track total clicks per link

### ✅ Dashboard

* Table view of all user URLs
* Truncated original URLs with tooltip
* Click count
* Created date
* Delete links
* Usage counter (Free Tier)

### ✅ Usage Limits

* Free tier: **max 100 URLs per user**
* Backend enforced
* Frontend alert when limit reached

---

## Database Setup (PostgreSQL + pgAdmin)

### pgAdmin Access

* URL: `http://localhost:5050`
* Email: `admin@example.com`
* Password: `admin`

### PostgreSQL Credentials

* Host: `postgres`
* Port: `5432`
* User: `postgres`
* Password: `password`
* Database: `url_shortener`

---

## ✅ Backend Setup

### Install Dependencies

yarn install

### Environment Variables (`backend/.env`)

DATABASE_URL="postgresql://postgres:password@localhost:5432/db_name"
JWT_SECRET="secret-key"
BASE_URL=
PORT=

### Prisma Setup

yarn prisma generate
yarn prisma migrate dev --name init

### Run Backend

yarn dev

---

## ✅ Frontend Setup

### Install Dependencies

yarn install

### Run Frontend

yarn dev

---

## API Endpoints

### Auth

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register user |
| POST   | `/api/auth/login`    | Login user    |

### URLs

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/url/shorten`   | Create short URL |
| GET    | `/api/url/dashboard` | List user URLs   |
| DELETE | `/api/url/:id`       | Delete URL       |

### Redirect

| Method | Endpoint      |
| ------ | ------------- |
| GET    | `/:code` |

---

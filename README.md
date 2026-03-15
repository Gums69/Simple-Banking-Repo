# NovaBank - Simple Banking System

A full-stack banking application with a premium UI and robust backend.

## Tech Stack
- **Frontend:** React, Vite, TailwindCSS (v4), Context API
- **Backend:** Node.js, Express, MongoDB, JSON Web Token (JWT)

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

## Setup & Run

### 1. Backend
```bash
cd server
npm install
# Create .env file if not exists (see .env.example)
npm run dev
```

### 2. Frontend
```bash
cd client
npm install
npm run dev
```

## Features
- **Authentication:** Login, Register (JWT Secure)
- **Role Based Access:** Customer and Admin dashboards
- **Transactions:** Deposit, Withdraw, Transfer
- **History:** View transaction logs
- **Admin:** View all users and their balances

## Default Config
- MongoDB: `mongodb://localhost:27017/banking_system`
- Server Port: 5000
- Client Port: 5173

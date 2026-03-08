# Department Wallet System

## Project Overview

This project is a simple **Department Wallet Management System** that allows business units to manage a shared wallet and record expenses.  
Users can make payments to vendors, view wallet balances, and track transaction history.

The system also includes a **concurrency simulation** to test multiple payments happening at the same time and ensures the wallet balance updates correctly using database transactions.

This project was built as part of a backend assignment to demonstrate:

- API design
- Database modeling
- Transaction safety
- Basic frontend interaction

---

# Tech Stack

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL

### Frontend

- React
- TypeScript
- Axios
- TailwindCSS

### Database

- PostgreSQL with Prisma schema and migrations

---

# Database Schema

### User

Represents a system user.

| Field | Type   |
| ----- | ------ |
| id    | Int    |
| name  | String |

---

### Wallet

Represents a department/business unit wallet.

| Field   | Type   |
| ------- | ------ |
| id      | Int    |
| name    | String |
| balance | Float  |

---

### Transaction

Stores all wallet payment records.

| Field     | Type     |
| --------- | -------- |
| id        | Int      |
| walletId  | Int      |
| userId    | Int      |
| vendor    | String   |
| amount    | Float    |
| status    | String   |
| createdAt | DateTime |

---

# Setup Instructions

## 1 Clone the repository

````bash
git clone https://github.com/SKAhire/pern-expense-wallet.git
cd pern-expense-wallet

# Backend Setup

### 1. Navigate to backend

```bash
cd backend
````

### 2. Install dependencies

```bash
npm install
```

### 3. Create environment file

Create a `.env` file and add:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/wallet_db"
PORT=5000
```

### 4. Run Prisma migrations

```bash
npx prisma migrate dev
```

### 5. Seed initial data (optional)

```bash
npx prisma db seed
```

This creates:

- Sample users
- Wallets
- Starting wallet balance ₹2000

### 6. Start backend server

```bash
npm run dev
```

Backend runs on: `http://localhost:5000`

---

# Frontend Setup

### 1. Navigate to frontend

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the frontend

```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

# API Endpoints

### Get Wallet

```
GET /api/wallet/:walletId
```

Returns wallet details including balance.

---

### Get Transactions

```
GET /api/wallet/transactions/:walletId
```

Returns transaction history for a wallet.

---

### Pay Expense

```
POST /api/wallet/pay
```

Request body:

```json
{
  "walletId": 1,
  "userId": 1,
  "amount": 500,
  "vendor": "Vendor Name"
}
```

Creates a transaction and deducts balance.

---

### Reset Wallet

```
POST /api/wallet/reset
```

Resets wallet balance to ₹2000.

---

### Simulate Concurrent Payments

```
POST /api/wallet/simulate
```

Creates multiple payment requests to test concurrency.

---

# Concurrency Handling

Wallet payments are executed using Prisma database transactions to ensure:

- Balance updates safely
- No race conditions
- Atomic wallet + transaction updates

**Example:**

```
wallet update + transaction creation
```

> If one fails, the entire transaction is rolled back.

---

# Assumptions Made

- Each business unit has one wallet.
- Wallet starts with ₹2000.
- All payments are recorded as transactions.
- No authentication is implemented for this assignment.
- Frontend simulates users and business units.

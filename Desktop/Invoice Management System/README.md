# Invoice Management System

A full-stack Invoice Management System with React.js frontend, Express.js backend, and SQLite database.

## Features
- **Authentication**: User registration and login.
- **Dashboard**: View all invoices with sorting (Date, Amount) and filtering (Status).
- **Invoice Management**: Create, Edit, and Delete invoices.
- **Responsive Design**: Clean and simple UI.

## Tech Stack
- **Frontend**: React (Vite), Plain CSS.
- **Backend**: Node.js, Express.js.
- **Database**: SQLite (local file database).

## Project Structure
```
/backend        # Node.js/Express Server
/frontend       # React Application
```

## Setup Instructions

### Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
   The backend runs on `http://localhost:5000`.

### Frontend
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application runs on `http://localhost:5173` (or similar).

## Usage
1. Register a new account.
2. Log in with your credentials.
3. Use the "Add Invoice" button to create new invoices.
4. Click "Edit" or "Delete" on existing invoices.
5. Use the dropdown to filter by status or click headers (Date, Amount) to sort.

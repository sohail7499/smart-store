# Smart Store

## Project Overview

Smart Store is a full-stack e-commerce web application.
It uses Angular for the frontend, Node.js and Express.js for the backend, and Microsoft SQL Server for database management.

## Features

- Browse Products
- View Product Details
- Search and Category Filtering
- Add Products to Cart
- Increase/Decrease Cart Quantity
- Remove Products from Cart
- Cart Data Persistence After Page Refresh

## Tech Stack

- Frontend: Angular, TypeScript, Tailwind CSS.
- Backend: Node.js, Express.js
- Database: Microsoft SQL Server
- Tools: Git, GitHub, Visual Studio Code, Thunder Client, SQL Server Management Studio (SSMS)

## Project Structure

```text
smart-store/
├── backend/
│   ├── db.ts
│   ├── importProducts.ts
│   ├── index.ts
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
├── public/
├── src/
│   └── app/
│       ├── components/
│       │   ├── cart/
│       │   ├── header/
│       │   ├── home/
│       │   ├── product-details/
│       │   ├── products/
│       │   └── search-component/
│       └── services/
│           ├── cart.ts
│           ├── product-interface.ts
│           ├── products.spec.ts
│           └── products.ts
├── angular.json
├── package.json
├── .gitignore
└── README.md
```

## Installation & Setup

The backend and frontend must run in separate terminals.

- Backend: http://localhost:3000
- Frontend: http://localhost:4200

### Backend

```bash
cd backend
npm install

# Import products into SQL Server
npx tsx importProducts.ts

# Start backend server
npx tsx watch index.ts
```

### Frontend

Open a separate terminal in the smart-store root directory:

```bash
npm install
ng serve
```

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint             | Description              |
| ------ | -------------------- | ------------------------ |
| GET    | /api/health          | Check API status         |
| GET    | /api/products        | Fetch all products       |
| GET    | /api/products/:id    | Fetch product by ID      |
| GET    | /api/cart            | Fetch cart items         |
| POST   | /api/cart            | Add product to cart      |
| PATCH  | /api/cart/:productId | Update cart quantity     |
| DELETE | /api/cart/:productId | Remove product from cart |

## Database Setup

1. Open SQL Server Management Studio (SSMS).
2. Create a database named `SmartStoreDB`.
3. Create the required tables: `Products` and `CartItem`.
4. Configure the following environment variables in the backend `.env` file:
   Create a `.env` file inside the backend directory and add the required database credentials.
   - DB_USER
   - DB_PASSWORD
   - DB_SERVER
   - DB_DATABASE
   - DB_PORT
5. Make sure SQL Server is running before starting the backend.

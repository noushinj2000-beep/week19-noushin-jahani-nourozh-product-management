# Nourozh Product Management

A product management dashboard built with React, PHP, and MySQL.

This project was developed as a practical full-stack learning project.

## Features

- User registration
- User login and logout
- Session-based authentication
- Protected product dashboard
- Display products from MySQL
- Create new products
- Edit existing products
- Delete products with confirmation
- REST API built with PHP
- MVC-style backend structure

## Technologies

### Frontend
- React
- Vite
- JavaScript
- React Router
- CSS

### Backend
- PHP
- PDO
- MySQL
- REST API
- Session-based authentication

## Project Structure

```text
nourozh-product-management/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── products.php
│   ├── register.php
│   ├── login.php
│   ├── checkAuth.php
│   └── logout.php
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md
Requirements
- PHP 8.0 or higher
- MySQL
- Apache server
- Node.js and npm
Requirements
- PHP 8.0 or higher
- MySQL
- Apache server
- Node.js and npm
Installation
1. Clone the project

git clone YOUR_REPOSITORY_URL

2. Database setup
Import the following file into phpMyAdmin:

database/schema.sql

This creates the database and required tables.
3. Backend configuration
Copy:

backend/config/database.example.php

Rename the copied file to:

backend/config/database.php

Then update the database credentials according to your local environment.
4. Start the PHP backend
Place the backend folder in your Apache web root.

For example, with WAMP:

D:\wamp64\www\nourozh-api\backend
Frontend configuration
Create a .env file inside the frontend folder:

VITE_API_URL=http://localhost/nourozh-api/backend

6. Install frontend dependencies
Open a terminal inside the frontend directory:

npm install

7. Run the development server
npm run dev
Open the local address provided by Vite, usually:

http://localhost:5173


| Endpoint | Method | Description |
|---|---|---|
| register.php | POST | Register a user |
| login.php | POST | User login |
| checkAuth.php | GET | Check authentication |
| logout.php | POST | User logout |
| products.php | GET | Get all products |
| products.php | POST | Create a product |
| products.php | PUT | Update a product |
| products.php | DELETE | Delete a product |

Security Notes
- Database credentials are not included in the repository.
- The local database.php file is excluded through .gitignore.
- Passwords are stored using PHP password_hash().
- Password verification uses password_verify().
- Product endpoints require authentication.

Project Purpose
This project demonstrates practical skills in frontend development, backend development, database integration, REST API design, and session-based authentication.



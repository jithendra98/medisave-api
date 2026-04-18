# 💊 MediSave API

> **Medicine Order & Prescription Management REST API** — Compare branded vs generic medicine prices, place orders, upload prescriptions, and save on every medicine.

Built with Node.js, Express, and MySQL following clean MVC architecture.

---

## 📋 Features

- 🔐 **User Authentication** — Register & login with JWT-based security
- 💊 **Medicine Catalogue** — Browse, search, and filter medicines by category
- 💚 **Generic Substitutes** — Find cheaper generic alternatives with savings percentage
- 🛒 **Order Management** — Place orders, view history, and track order status
- 📄 **Prescription Upload** — Upload and manage prescription images via Multer
- ✅ **Input Validation** — All inputs validated with express-validator
- 🔒 **Password Security** — bcryptjs hashing with 12 salt rounds
- 📦 **Seed Data** — 10 real Indian branded medicines with generic substitutes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **MySQL** | Relational database |
| **mysql2** | MySQL driver (Promise-based) |
| **JWT** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **Multer** | File upload handling |
| **express-validator** | Input validation |
| **dotenv** | Environment configuration |
| **cors** | Cross-origin requests |
| **nodemon** | Dev auto-restart |

---

## 📁 Project Structure

```
medisave-api/
├── config/
│   ├── db.js              # MySQL connection pool
│   ├── schema.sql         # Database schema (6 tables)
│   └── runSchema.js       # Schema runner script
├── controllers/
│   ├── authController.js        # Register & Login logic
│   ├── medicineController.js    # Medicine CRUD & substitutes
│   ├── orderController.js       # Order placement & management
│   └── prescriptionController.js # Prescription upload & retrieval
├── middleware/
│   ├── auth.js            # JWT verification middleware
│   ├── validate.js        # express-validator rules
│   └── upload.js          # Multer configuration
├── models/
│   ├── User.js            # User database operations
│   ├── Medicine.js        # Medicine queries & substitute lookups
│   ├── Order.js           # Order & order_items (transactions)
│   └── Prescription.js    # Prescription CRUD
├── routes/
│   ├── authRoutes.js
│   ├── medicineRoutes.js
│   ├── orderRoutes.js
│   └── prescriptionRoutes.js
├── uploads/               # Prescription images (auto-created)
├── server.js              # App entry point
├── seed.js                # Seed data (10 medicines + substitutes)
├── .env                   # Environment variables
├── .env.example           # Env template
├── .gitignore
├── package.json
├── MediSave_API.postman_collection.json
└── README.md
```

---

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** v16+ → [Download](https://nodejs.org/)
- **MySQL** v8+ → [Download](https://dev.mysql.com/downloads/)

### 1. Clone & Install Dependencies

```bash
cd medisave-api
npm install
```

### 2. Configure Environment

```bash
# Copy the example env file
cp .env.example .env

# Edit .env and set your MySQL password:
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secret_key
```

### 3. Create Database & Tables

```bash
npm run schema
```

This creates the `medisave_db` database and all 6 tables.

### 4. Seed Sample Data

```bash
npm run seed
```

This inserts 10 branded medicines, 10 generic substitutes, and links them.

### 5. Start the Server

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

Server runs at: **http://localhost:5000**

---

## 📡 API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register a new user | ❌ |
| POST | `/api/auth/login` | Login & get JWT token | ❌ |

### 💊 Medicines

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/medicines` | List all medicines (search & filter) | ❌ |
| GET | `/api/medicines/categories` | Get all categories | ❌ |
| GET | `/api/medicines/:id` | Get single medicine | ❌ |
| GET | `/api/medicines/:id/substitutes` | Get cheaper substitutes | ❌ |

**Query Parameters:**
- `?search=paracetamol` — Search by name, brand, or generic name
- `?category=Pain Relief` — Filter by category

### 🛒 Orders

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/orders` | Place a new order | ✅ |
| GET | `/api/orders` | Get user's order history | ✅ |
| GET | `/api/orders/:id` | Get order details with items | ✅ |
| PATCH | `/api/orders/:id/status` | Update order status | ✅ |

**Order Status Values:** `pending` → `confirmed` → `shipped` → `delivered` / `cancelled`

### 📄 Prescriptions

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/prescriptions` | Upload prescription image | ✅ |
| GET | `/api/prescriptions` | Get user's prescriptions | ✅ |

**Upload:** Use `multipart/form-data` with field name `prescription` (JPEG/PNG/WebP, max 5MB)

---

## 🧪 Testing with Postman

1. Import `MediSave_API.postman_collection.json` into Postman
2. The collection uses variables: `baseUrl` (default: `http://localhost:5000/api`) and `token`
3. Run **Register** or **Login** first — the token is auto-saved for subsequent requests
4. All protected endpoints automatically include the `Authorization: Bearer {{token}}` header

---

## 📊 Sample Seed Data

| Branded Medicine | Price (₹) | Generic Substitute | Price (₹) | Savings |
|-----------------|-----------|-------------------|-----------|---------|
| Crocin 500mg | 35 | Paracetamol 500mg | 5 | 85.71% |
| Allegra 120mg | 180 | Fexofenadine 120mg | 40 | 77.78% |
| Glycomet 500mg | 120 | Metformin 500mg | 25 | 79.17% |
| Atorva 10mg | 200 | Atorvastatin 10mg | 35 | 82.50% |
| Azithral 500mg | 95 | Azithromycin 500mg | 20 | 78.95% |
| Pan 40mg | 110 | Pantoprazole 40mg | 18 | 83.64% |
| Telma 40mg | 155 | Telmisartan 40mg | 30 | 80.65% |
| Shelcal 500mg | 140 | Calcium Carbonate 500mg | 28 | 80.00% |
| Ecosprin 75mg | 35 | Aspirin 75mg | 7 | 80.00% |
| Thyronorm 50mcg | 130 | Levothyroxine 50mcg | 22 | 83.08% |

---

## 📜 License

ISC

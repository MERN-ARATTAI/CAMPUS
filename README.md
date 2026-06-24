# Campus Competition Management System - Backend

A Node.js + Express + MongoDB REST API built in MVC structure.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env and set your MONGO_URI and JWT_SECRET
```

### 3. Run the Server
```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

### 4. Create First Admin (one-time setup)
```http
POST /api/auth/setup
Content-Type: application/json

{
  "username": "admin",
  "password": "yourpassword"
}
```

---

## 📁 Project Structure (MVC)

```
campus-competition-backend/
├── server.js               # Entry point
├── config/
│   └── db.js               # MongoDB connection
├── models/                 # M - Mongoose schemas
│   ├── Admin.js
│   ├── Competition.js
│   ├── Registration.js
│   ├── Winner.js
│   └── Certificate.js
├── controllers/            # C - Business logic
│   ├── authController.js
│   ├── competitionController.js
│   ├── registrationController.js
│   ├── winnerController.js
│   ├── certificateController.js
│   └── historyController.js
├── routes/                 # R - Express routers
│   ├── authRoutes.js
│   ├── competitionRoutes.js
│   ├── registrationRoutes.js
│   ├── winnerRoutes.js
│   ├── certificateRoutes.js
│   └── historyRoutes.js
├── middleware/
│   ├── authMiddleware.js   # JWT protection
│   └── uploadMiddleware.js # Multer file upload
└── uploads/                # Certificate files (auto-created)
    └── certificates/
```

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/setup` | Public | Create first admin (one-time) |
| POST | `/api/auth/login` | Public | Admin login → returns JWT |
| POST | `/api/auth/logout` | Private | Logout |
| GET  | `/api/auth/me` | Private | Get current admin |

### Competitions
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/competitions` | Public | List published competitions (filter: ?category=inter_college&department=CS) |
| GET | `/api/competitions/:id` | Public | Get one competition |
| GET | `/api/competitions/admin/all` | Admin | All competitions including unpublished |
| POST | `/api/competitions` | Admin | Create competition |
| PUT | `/api/competitions/:id` | Admin | Update competition |
| PATCH | `/api/competitions/:id/publish` | Admin | Publish competition |
| DELETE | `/api/competitions/:id` | Admin | Delete competition |

### Registrations
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/registrations` | Public | Register for a competition |
| GET | `/api/registrations` | Admin | All registrations |
| GET | `/api/registrations/:id` | Admin | Get one registration |
| GET | `/api/registrations/competition/:id` | Admin | Registrations by competition |

### Winners
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/winners/competition/:id` | Public | Get winners for a competition |
| POST | `/api/winners` | Admin | Add/update winner |
| GET | `/api/winners` | Admin | All winners |
| DELETE | `/api/winners/:id` | Admin | Remove winner entry |

### Certificates
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/certificates/registration/:id` | Public | Get certificates by registration |
| POST | `/api/certificates` | Admin | Upload certificate (multipart/form-data) |
| GET | `/api/certificates` | Admin | All certificates |
| GET | `/api/certificates/competition/:id` | Admin | Certificates by competition |

### History
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/history` | Admin | Completed competitions history |
| GET | `/api/history/stats` | Admin | Dashboard stats |
| PATCH | `/api/history/complete/:id` | Admin | Mark competition as completed |

---

## 📋 Request / Response Examples

### Register for a Competition
```json
POST /api/registrations
{
  "competitionId": "6507a...",
  "participants": [
    {
      "name": "John Doe",
      "rollNo": "21CS001",
      "department": "CS",
      "year": "2nd",
      "phoneNo": "9876543210"
    },
    {
      "name": "Jane Smith",
      "rollNo": "21CS002",
      "department": "CS",
      "year": "2nd",
      "phoneNo": "9876543211"
    }
  ]
}
```

### Create Competition (Admin)
```json
POST /api/competitions
Authorization: Bearer <token>
{
  "eventTitle": "Tech Fest 2026",
  "description": "Annual technical festival",
  "competitionName": "PPT Presentation",
  "category": "inter_college",
  "department": "CS",
  "collegeName": "ABC College",
  "maxParticipants": 30,
  "date": "2026-07-11"
}
```

### Upload Certificate (Admin - multipart/form-data)
```
POST /api/certificates
Authorization: Bearer <token>
Form fields:
  - certificate: [file]
  - competitionId: "6507a..."
  - registrationId: "6507b..."
  - participantName: "John Doe"
  - certificateType: "participation" | "winner"
```

---

## 🗄️ Department Options
`CS` | `BIO` | `ENG` | `MICRO` | `COMMERCE`

## 🏫 Category Options
`inter_college` | `intra_college`

## 📊 Competition Status
`upcoming` | `ongoing` | `completed`

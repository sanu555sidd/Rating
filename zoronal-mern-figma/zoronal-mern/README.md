# Review&RATE — MERN Stack App

Full-stack company review and rating system built to match the Figma design.

## 📁 Structure
```
zoronal-mern/
├── backend/
│   ├── config/multer.js
│   ├── controllers/
│   │   ├── companyController.js
│   │   └── reviewController.js
│   ├── models/
│   │   ├── Company.js
│   │   └── Review.js
│   ├── routes/
│   │   ├── companyRoutes.js
│   │   └── reviewRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── Navbar.jsx       ← Review&RATE logo, search, SignUp/Login
    │   │   │   ├── StarDisplay.jsx  ← Read-only star display
    │   │   │   └── StarPicker.jsx   ← Interactive star rating input
    │   │   ├── Company/
    │   │   │   ├── AddCompanyModal.jsx
    │   │   │   └── CompanyCard.jsx  ← Horizontal card with Detail Review btn
    │   │   └── Review/
    │   │       ├── AddReviewModal.jsx
    │   │       └── ReviewCard.jsx   ← Avatar, name, date, stars, text
    │   ├── pages/
    │   │   ├── CompaniesPage.jsx    ← City filter, Find Company, + Add Company
    │   │   └── CompanyDetailPage.jsx ← Company header + reviews list
    │   ├── services/api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css               ← Full Figma-matched styles
    ├── .env.example
    └── package.json
```

## 🚀 Setup

### Prerequisites
- Node.js v18+
- MongoDB running locally (or Atlas)

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Set MONGO_URI in .env
npm run dev
# Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm start
# Runs on http://localhost:3000
```

## 📦 Dependencies

### Backend
| Package | Purpose |
|---|---|
| express | Web framework |
| mongoose | MongoDB ODM |
| cors | Cross-origin requests |
| dotenv | Env vars |
| multer | Logo file uploads |
| express-validator | Input validation |
| morgan | HTTP logging |
| nodemon (dev) | Auto-restart |

### Frontend
| Package | Purpose |
|---|---|
| react, react-dom | UI library |
| react-router-dom | Routing |
| axios | API calls |
| react-hot-toast | Notifications |

## 🔌 API Reference

### Companies
| Method | Route | Description |
|---|---|---|
| GET | /api/companies | List (params: search, city, sortBy, order) |
| POST | /api/companies | Create (multipart/form-data with logo) |
| GET | /api/companies/:id | Get one |
| PUT | /api/companies/:id | Update |
| DELETE | /api/companies/:id | Delete |

### Reviews
| Method | Route | Description |
|---|---|---|
| GET | /api/reviews/:companyId | List (params: sortBy, order) |
| POST | /api/reviews/:companyId | Create |
| PATCH | /api/reviews/:id/like | Like |
| DELETE | /api/reviews/:id | Delete |

## 🎨 Design
- **Color**: Purple `#7C3AED` primary, yellow `#FBBF24` stars
- **Font**: Inter
- **Layout**: Navbar + horizontal company cards with Detail Review button
- **Detail page**: Company header card + reviews list with avatars

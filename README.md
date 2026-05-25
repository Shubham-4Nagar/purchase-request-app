# 🛒 Purchase Request Management Module
**K95 Foods Pvt. Ltd. | Toyo Kombucha**

A Mini ERP module for managing internal purchase requests with
role-based approval workflows.

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js + Vite |
| Backend | Node.js + Express.js |
| Database | PostgreSQL |
| Auth | Google OAuth 2.0 |

---

## 🚀 Local Setup

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/purchase-request-app.git
cd purchase-request-app
```

### 2. Setup Database
```bash
psql -U postgres -c "CREATE DATABASE purchase_request_db;"
psql -U postgres -d purchase_request_db -f backend/schema.sql
```

### 3. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Fill in your values in .env
npm run dev
```

### 4. Setup Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### 5. Open Browser
Go to http://localhost:5173

---

## ⚙️ Environment Variables

### Backend `.env`
```env
PORT=5000
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/purchase_request_db
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
SESSION_SECRET=any_random_string
CLIENT_URL=http://localhost:5173
ALLOWED_DOMAIN=k95foods.com
```

### Frontend `.env`
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🔑 Making a User a Manager
```sql
UPDATE users SET role = 'manager' WHERE email = 'manager@k95foods.com';
```

---

## ✅ Features
- Google OAuth restricted to company domain
- Dashboard with live stats
- Purchase request form with all required fields
- Status workflow: Draft → Submitted → Approved/Rejected
- Manager approval panel with remarks
- Search and filter by status, department, priority
- Audit log for every action
- CSV export with active filters applied

---

## 📄 Documentation
- [AI Usage Disclosure](./AI_USAGE.md)
- [Known Limitations](./KNOWN_LIMITATIONS.md)

---

## 🤖 AI Disclosure
AI tools were used in this project.
See [AI_USAGE.md](./AI_USAGE.md) for full details.

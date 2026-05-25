# Purchase Request App — Backend

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Create PostgreSQL database
```bash
psql -U postgres -c "CREATE DATABASE purchase_request_db;"
psql -U postgres -d purchase_request_db -f schema.sql
```

### 3. Configure environment
```bash
cp .env.example .env
# Fill in your values in .env
```

### 4. Run the server
```bash
npm run dev      # development
npm start        # production
```

Server runs on http://localhost:5000

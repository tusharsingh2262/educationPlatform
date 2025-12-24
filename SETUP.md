# Quick Setup Guide

## Prerequisites

- Node.js v22.12.0 (64-bit) or higher installed
- PostgreSQL 12+ installed and running
- npm 10+ (comes with Node.js 22)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend and backend dependencies
npm run install:all
```

### 2. Database Setup

#### Option A: Using psql command line

```bash
# Create database
createdb education_platform

# Run schema
psql -d education_platform -f database/schema.sql
```

#### Option B: Using pgAdmin or another GUI

1. Create a new database named `education_platform`
2. Open the SQL query tool
3. Copy and paste the contents of `database/schema.sql`
4. Execute the script

### 3. Backend Configuration

1. Navigate to the backend directory:
```bash
cd backend
```

2. Copy the example environment file:
```bash
# On Windows (PowerShell)
Copy-Item .env.example .env

# On Mac/Linux
cp .env.example .env
```

3. Edit `.env` file and update these values:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=education_platform
DB_USER=postgres
DB_PASSWORD=your_actual_password
JWT_SECRET=change-this-to-a-random-secret-key
```

### 4. Run the Application

From the root directory:

```bash
# Start both frontend and backend
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Frontend
npm run dev:frontend

# Terminal 2 - Backend
npm run dev:backend
```

### 5. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Creating Your First User

1. Go to http://localhost:3000/signup
2. Create an account (defaults to 'student' role)
3. To create an instructor/admin, you'll need to update the database directly:

```sql
UPDATE users SET role = 'instructor' WHERE email = 'your-email@example.com';
```

## Troubleshooting

### Database Connection Issues

- Ensure PostgreSQL is running
- Check that your database credentials in `.env` are correct
- Verify the database `education_platform` exists

### Port Already in Use

- Frontend (3000): Change port in `frontend/vite.config.ts`
- Backend (5000): Change `PORT` in `backend/.env`

### Module Not Found Errors

- Delete `node_modules` folders and reinstall:
```bash
rm -rf node_modules frontend/node_modules backend/node_modules
npm run install:all
```

## Next Steps

1. Integrate a video streaming service (Mux, Cloudflare Stream)
2. Set up file storage (S3, Supabase Storage)
3. Add more features from the roadmap in README.md


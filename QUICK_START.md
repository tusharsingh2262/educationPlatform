# Quick Start Guide

Follow these steps to get your education platform running:

## Step 1: Install Dependencies

```bash
npm run install:all
```

This will install all dependencies for the root, frontend, and backend.

## Step 2: Set Up Database

### Option A: Using Command Line (if PostgreSQL is in your PATH)

```bash
# Create the database
createdb education_platform

# Run the schema
psql -d education_platform -f database/schema.sql
```

### Option B: Using pgAdmin (GUI)

1. Open pgAdmin
2. Connect to your PostgreSQL server
3. Right-click on "Databases" → Create → Database
4. Name it: `education_platform`
5. Right-click on the new database → Query Tool
6. Open `database/schema.sql` in a text editor
7. Copy all contents and paste into Query Tool
8. Execute (F5)

## Step 3: Configure Backend Environment

1. Navigate to backend folder:
```bash
cd backend
```

2. Copy the example env file:
```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

3. Open `backend/.env` and update these values:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=education_platform
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD_HERE
JWT_SECRET=your-super-secret-random-key-change-this
```

**Important:** Replace `YOUR_POSTGRES_PASSWORD_HERE` with your actual PostgreSQL password!

## Step 4: Start the Application

Go back to the root directory and run:

```bash
cd ..
npm run dev
```

This starts both frontend (port 3000) and backend (port 5000).

## Step 5: Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/health

## Step 6: Create Your First Account

1. Go to http://localhost:3000/signup
2. Create an account (defaults to 'student' role)
3. To make yourself an instructor/admin, run this SQL:
```sql
UPDATE users SET role = 'instructor' WHERE email = 'your-email@example.com';
```

## Troubleshooting

### "Cannot find module" errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules frontend/node_modules backend/node_modules
npm run install:all
```

### Database connection errors
- Make sure PostgreSQL is running
- Check your `.env` file has correct credentials
- Verify database `education_platform` exists

### Port already in use
- Frontend (3000): Edit `frontend/vite.config.ts`
- Backend (5000): Edit `PORT` in `backend/.env`

## What's Next?

Once everything is running, you can:
1. Add courses and chapters through the API
2. Integrate video streaming (Mux, Cloudflare Stream)
3. Set up file storage (S3, Supabase)
4. Add more features from the roadmap



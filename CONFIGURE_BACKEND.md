# Configure Backend - Step by Step

## Step 1: Create .env File

1. Navigate to the `backend` folder in your project
2. Copy the `.env.example` file to `.env`

**In PowerShell (from project root):**
```powershell
cd backend
Copy-Item .env.example .env
```

**Or manually:**
- Copy `backend/.env.example`
- Paste it in the same folder
- Rename it to `.env` (remove the `.example` part)

---

## Step 2: Edit .env File

Open `backend/.env` in VS Code and update these values:

### Database Configuration:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=education_platform
DB_USER=postgres
DB_PASSWORD=YOUR_POSTGRES_PASSWORD_HERE  ← Change this!
```

**Important:** Replace `YOUR_POSTGRES_PASSWORD_HERE` with the password you set when installing PostgreSQL!

### JWT Secret:
```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Change this to a random string!** For example:
- `JWT_SECRET=my-education-platform-secret-key-2024`
- Or generate one online: https://randomkeygen.com/

---

## Step 3: Save the File

Save the `.env` file (Ctrl+S)

---

## Step 4: Test the Connection

Let's verify everything works!


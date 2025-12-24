# Database Setup Guide for Windows

## Step-by-Step Database Setup

### Prerequisites Check
- ✅ PostgreSQL must be installed on your system
- ✅ pgAdmin should be installed (comes with PostgreSQL)

---

## Method 1: Using pgAdmin (Recommended for Windows)

### Step 1: Open pgAdmin

1. Press `Windows Key` and search for "pgAdmin"
2. Open pgAdmin 4
3. You may be prompted for a master password (set this when you first installed PostgreSQL)

### Step 2: Connect to PostgreSQL Server

1. In the left sidebar, expand "Servers"
2. Click on "PostgreSQL [version]" (usually PostgreSQL 15 or 16)
3. Enter your PostgreSQL password when prompted
4. If you forgot your password, you may need to reset it or check your PostgreSQL installation notes

### Step 3: Create the Database

1. Right-click on "Databases" in the left sidebar
2. Select "Create" → "Database..."
3. In the "Database" field, enter: `education_platform`
4. Click "Save"

### Step 4: Run the Schema Script

1. Right-click on the newly created `education_platform` database
2. Select "Query Tool"
3. Open the file `database/schema.sql` from this project in a text editor
4. Copy ALL the contents (Ctrl+A, Ctrl+C)
5. Paste it into the Query Tool window (Ctrl+V)
6. Click the "Execute" button (or press F5)
7. You should see "Query returned successfully" at the bottom

### Step 5: Verify Tables Were Created

1. In the left sidebar, expand `education_platform` database
2. Expand "Schemas" → "public" → "Tables"
3. You should see these tables:
   - users
   - courses
   - chapters
   - documents
   - enrollments
   - progress

✅ **Database setup complete!**

---

## Method 2: Using Command Line (If PostgreSQL is in PATH)

If you have PostgreSQL command line tools in your PATH:

### Step 1: Find PostgreSQL Installation

Common locations:
- `C:\Program Files\PostgreSQL\15\bin\`
- `C:\Program Files\PostgreSQL\16\bin\`

### Step 2: Add to PATH (Optional)

1. Open System Properties → Environment Variables
2. Add PostgreSQL bin folder to PATH
3. Restart terminal

### Step 3: Create Database

```powershell
# Navigate to PostgreSQL bin folder
cd "C:\Program Files\PostgreSQL\15\bin"

# Create database (replace 15 with your version)
.\createdb.exe -U postgres education_platform

# You'll be prompted for password
```

### Step 4: Run Schema

```powershell
# Run the schema file
.\psql.exe -U postgres -d education_platform -f "C:\Users\tusha\Desktop\education\database\schema.sql"
```

---

## Method 3: Using Full Path (If PostgreSQL is NOT in PATH)

### Step 1: Find Your PostgreSQL Installation

Look for PostgreSQL in:
- `C:\Program Files\PostgreSQL\`
- Check for folders like `15`, `16`, `14`, etc.

### Step 2: Create Database

```powershell
# Replace 15 with your PostgreSQL version number
& "C:\Program Files\PostgreSQL\15\bin\createdb.exe" -U postgres education_platform
```

### Step 3: Run Schema

```powershell
# Replace 15 with your PostgreSQL version number
& "C:\Program Files\PostgreSQL\15\bin\psql.exe" -U postgres -d education_platform -f "C:\Users\tusha\Desktop\education\database\schema.sql"
```

---

## Troubleshooting

### "Password authentication failed"
- Make sure you're using the correct PostgreSQL password
- Default user is usually `postgres`
- If you forgot the password, you may need to reset it

### "Database already exists"
- The database is already created, skip to Step 4 (Run Schema)
- Or drop it first: Right-click database → Delete/Drop

### "Permission denied"
- Make sure you're using the `postgres` superuser account
- Or use a user with CREATE DATABASE privileges

### Can't find pgAdmin
- Reinstall PostgreSQL and make sure to include pgAdmin
- Or download pgAdmin separately from: https://www.pgadmin.org/download/

---

## Next Steps

After database setup is complete:

1. Configure backend `.env` file (see SETUP.md)
2. Start the application: `npm run dev`
3. Test the connection by visiting: http://localhost:5000/health



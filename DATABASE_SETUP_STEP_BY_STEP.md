# Database Setup - Step by Step Guide

Follow these steps exactly:

## ✅ Step 1: Open pgAdmin

1. Press **Windows Key** on your keyboard
2. Type: `pgAdmin`
3. Click on **pgAdmin 4** (or whatever version you have)
4. Wait for it to open (may take a few seconds)

**If you don't have pgAdmin:**
- You need to install PostgreSQL first
- Download from: https://www.postgresql.org/download/windows/
- Make sure to install pgAdmin during installation

---

## ✅ Step 2: Connect to PostgreSQL Server

1. In the left sidebar, you'll see "Servers"
2. Click the arrow to expand it
3. You should see something like "PostgreSQL 15" or "PostgreSQL 16"
4. Click on it
5. **Enter your PostgreSQL password** when prompted
   - This is the password you set when installing PostgreSQL
   - If you forgot it, you may need to reset it

**Can't connect?**
- Make sure PostgreSQL service is running
- Check Windows Services (search "services" in Start menu)
- Look for "postgresql" service and make sure it's running

---

## ✅ Step 3: Create the Database

1. In the left sidebar, find "Databases" (under your PostgreSQL server)
2. **Right-click** on "Databases"
3. Select **"Create"** → **"Database..."**
4. A dialog box will open
5. In the "Database" field, type: `education_platform`
6. Click **"Save"** button at the bottom
7. You should see `education_platform` appear in the Databases list

---

## ✅ Step 4: Open Query Tool

1. In the left sidebar, expand "Databases"
2. Expand `education_platform` (the database you just created)
3. **Right-click** on `education_platform`
4. Select **"Query Tool"**
5. A new tab/window will open with a SQL editor

---

## ✅ Step 5: Copy the Schema SQL

1. Open the file `database/schema.sql` in VS Code (or any text editor)
2. **Select ALL** the text (Ctrl+A)
3. **Copy** it (Ctrl+C)

---

## ✅ Step 6: Paste and Execute

1. Go back to pgAdmin Query Tool
2. **Paste** the SQL (Ctrl+V)
3. You should see all the SQL commands in the editor
4. Click the **"Execute"** button (or press **F5**)
5. Wait a few seconds
6. At the bottom, you should see: **"Query returned successfully"**

---

## ✅ Step 7: Verify Tables Were Created

1. In the left sidebar, expand `education_platform`
2. Expand **"Schemas"**
3. Expand **"public"**
4. Expand **"Tables"**
5. You should see these 6 tables:
   - ✅ documents
   - ✅ enrollments
   - ✅ progress
   - ✅ users
   - ✅ courses
   - ✅ chapters

**If you see all 6 tables, you're done! 🎉**

---

## 🆘 Troubleshooting

### "Query returned with errors"
- Check the error message at the bottom
- Make sure you copied the ENTIRE schema.sql file
- Try executing again

### "Database already exists"
- The database is already created, that's fine!
- Just skip to Step 4 (Open Query Tool)

### Can't find pgAdmin
- PostgreSQL might not be installed
- Or pgAdmin wasn't installed with PostgreSQL
- Install PostgreSQL from: https://www.postgresql.org/download/windows/

---

## Next Steps After Database Setup

Once you see all 6 tables, you're ready for the next step:

1. **Configure Backend** - Create `.env` file in `backend/` folder
2. **Start Application** - Run `npm run dev`

Let me know when you've completed these steps or if you need help with any step!



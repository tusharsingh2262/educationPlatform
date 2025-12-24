# Create Database - Step by Step

## Step 1: Connect to PostgreSQL in pgAdmin

1. **Open pgAdmin** (if not already open)
2. Click **"Add New Server"** (or right-click "Servers" → "Register" → "Server")
3. Fill in:
   - **General** tab → Name: `PostgreSQL`
   - **Connection** tab:
     - Host: `localhost`
     - Port: `5432`
     - Database: `postgres`
     - Username: `postgres`
     - Password: (your PostgreSQL password)
     - ✅ Check "Save password"
   - Click **"Save"**

✅ You should now see your server in the left sidebar!

---

## Step 2: Create the Database

1. In the left sidebar, **expand** your PostgreSQL server (click the arrow)
2. **Expand** "Databases"
3. **Right-click** on "Databases"
4. Select **"Create"** → **"Database..."**
5. In the dialog box:
   - **Database**: Type `education_platform`
   - Click **"Save"**
6. You should see `education_platform` appear in the Databases list ✅

---

## Step 3: Open Query Tool

1. In the left sidebar, **expand** "Databases"
2. **Expand** `education_platform` (the database you just created)
3. **Right-click** on `education_platform`
4. Select **"Query Tool"**
5. A SQL editor window will open on the right side ✅

---

## Step 4: Copy and Run the Schema

1. **Open** the file `database/schema.sql` in VS Code (or any text editor)
   - The file is in your project: `C:\Users\tusha\Desktop\education\database\schema.sql`
2. **Select ALL** the text (Ctrl+A)
3. **Copy** it (Ctrl+C)
4. **Go back to pgAdmin Query Tool**
5. **Paste** the SQL (Ctrl+V)
6. You should see all the SQL commands in the editor
7. Click the **"Execute"** button (or press **F5**)
8. Wait a few seconds
9. At the bottom, you should see: **"Query returned successfully"** ✅

---

## Step 5: Verify Tables Were Created

1. In the left sidebar, expand `education_platform`
2. Expand **"Schemas"**
3. Expand **"public"**
4. Expand **"Tables"**
5. You should see **6 tables**:
   - ✅ documents
   - ✅ enrollments
   - ✅ progress
   - ✅ users
   - ✅ courses
   - ✅ chapters

**If you see all 6 tables, the database is set up correctly! 🎉**

---

## Next Steps After Database Setup

Once you see all 6 tables:

1. **Configure Backend** - Create `.env` file in `backend/` folder
2. **Start Application** - Run `npm run dev`

Let me know when you've completed these steps!


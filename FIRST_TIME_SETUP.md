# First Time PostgreSQL Setup in pgAdmin

## Step 1: Add New Server (Connect to PostgreSQL)

1. In the pgAdmin welcome screen, click on **"Add New Server"** card
   - OR right-click "Servers" in the left sidebar → "Register" → "Server"

2. A dialog box will open with tabs:
   - **General** tab:
     - **Name**: Type `PostgreSQL` (or any name you like)
   
   - **Connection** tab (IMPORTANT):
     - **Host name/address**: `localhost` (or `127.0.0.1`)
     - **Port**: `5432` (default PostgreSQL port)
     - **Maintenance database**: `postgres`
     - **Username**: `postgres` (default)
     - **Password**: Enter your PostgreSQL password
       - This is the password you set when installing PostgreSQL
       - If you forgot it, you may need to reset it
   
   - **Save password**: ✅ Check this box (so you don't have to enter it every time)

3. Click **"Save"** button

4. If successful, you'll see your server appear in the left sidebar under "Servers"

---

## Step 2: Create the Database

1. In the left sidebar, expand your server (click the arrow)
2. Expand "Databases"
3. **Right-click** on "Databases"
4. Select **"Create"** → **"Database..."**
5. In the dialog:
   - **Database**: Type `education_platform`
   - Click **"Save"**

---

## Step 3: Run the Schema

1. In the left sidebar, expand "Databases"
2. Expand `education_platform` (the database you just created)
3. **Right-click** on `education_platform`
4. Select **"Query Tool"**
5. A SQL editor will open on the right side
6. Open `database/schema.sql` file in VS Code
7. **Select ALL** (Ctrl+A) and **Copy** (Ctrl+C)
8. **Paste** into the pgAdmin Query Tool (Ctrl+V)
9. Click the **"Execute"** button (or press F5)
10. You should see "Query returned successfully" at the bottom

---

## Step 4: Verify

1. In left sidebar, expand `education_platform`
2. Expand "Schemas" → "public" → "Tables"
3. You should see 6 tables:
   - documents
   - enrollments
   - progress
   - users
   - courses
   - chapters

✅ **Done!**


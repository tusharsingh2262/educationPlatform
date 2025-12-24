# Skip Stack Builder - You Don't Need It!

## What is Stack Builder?

Stack Builder is an **optional** tool for installing additional PostgreSQL-related software. You **don't need it** for this project!

---

## What to Do:

### ✅ Skip Stack Builder

1. In the Stack Builder window, click **"Cancel"**
2. You can also close it if it opens automatically

**You already have everything you need:**
- ✅ PostgreSQL Server (installed)
- ✅ pgAdmin (installed)

---

## Next Steps: Verify PostgreSQL is Running

### Step 1: Check PostgreSQL Service

1. Press **Windows Key + R**
2. Type: `services.msc` and press Enter
3. Look for a service named something like:
   - `postgresql-x64-16`
   - `PostgreSQL Server 16`
   - Or similar
4. Check the **Status** column:
   - Should say **"Running"** ✅
   - If it says **"Stopped"**:
     - Right-click → **Start**
     - Right-click → **Properties** → Set Startup type to **"Automatic"**

---

## Step 2: Connect in pgAdmin

Now go back to pgAdmin:

1. If pgAdmin is still open, click **"Add New Server"** again
   - OR right-click "Servers" → "Register" → "Server"

2. **General** tab:
   - Name: `PostgreSQL` (or any name)

3. **Connection** tab:
   - Host name/address: `localhost`
   - Port: `5432`
   - Maintenance database: `postgres`
   - Username: `postgres`
   - Password: **The password you set during PostgreSQL installation**
   - ✅ Check "Save password"

4. Click **"Save"**

5. It should connect successfully! ✅

---

## If Connection Still Fails:

### Check these:

1. **Is PostgreSQL service running?**
   - Check Windows Services (services.msc)
   - Start it if stopped

2. **Is the password correct?**
   - Use the password you set during installation
   - If you forgot it, you may need to reset it

3. **Try restarting your computer**
   - Sometimes services need a restart after installation

---

## After Successful Connection:

Once you see your PostgreSQL server in pgAdmin's left sidebar:

1. ✅ Expand the server
2. ✅ Create database `education_platform`
3. ✅ Run the schema.sql file

Let me know when you're connected!


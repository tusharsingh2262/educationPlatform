# Install PostgreSQL on Windows

## Why You Need This

You have **pgAdmin** (the management tool) but **PostgreSQL** (the actual database server) is not installed. You need both!

---

## Step-by-Step Installation

### Step 1: Download PostgreSQL

1. Go to: https://www.postgresql.org/download/windows/
2. Click on **"Download the installer"** button
3. Or go directly to: https://www.enterprisedb.com/downloads/postgres-postgresql-downloads
4. Select:
   - **Version**: Latest (PostgreSQL 16 or 15)
   - **Platform**: Windows x86-64
5. Click **"Download"**

### Step 2: Run the Installer

1. Run the downloaded `.exe` file
2. Click **"Next"** through the welcome screen
3. **Installation Directory**: Keep default (usually `C:\Program Files\PostgreSQL\16`)
4. Click **"Next"**

### Step 3: Select Components

Make sure these are checked:
- ✅ **PostgreSQL Server** (REQUIRED)
- ✅ **pgAdmin 4** (you may already have this, but check it anyway)
- ✅ **Stack Builder** (optional, but useful)
- ✅ **Command Line Tools** (useful)

Click **"Next"**

### Step 4: Data Directory

Keep the default: `C:\Program Files\PostgreSQL\16\data`
Click **"Next"**

### Step 5: Set Password (IMPORTANT!)

1. **Password**: Enter a password for the `postgres` user
   - ⚠️ **REMEMBER THIS PASSWORD!** You'll need it to connect
   - Write it down somewhere safe
   - Example: `MyPostgres2024!` (but use your own)
2. **Port**: Keep `5432` (default)
3. Click **"Next"**

### Step 6: Advanced Options

- **Locale**: Keep default (usually matches your system)
- Click **"Next"**

### Step 7: Pre Installation Summary

Review the settings and click **"Next"**

### Step 8: Installation

Wait for installation to complete (may take a few minutes)
Click **"Next"** when done

### Step 9: Completing Setup

- ✅ Uncheck "Launch Stack Builder" (unless you need it)
- Click **"Finish"**

---

## Step 10: Verify Installation

1. **Check Windows Services**:
   - Press `Windows Key + R`
   - Type: `services.msc`
   - Look for "postgresql-x64-16" (or similar)
   - Status should be **"Running"**

2. **If service is not running**:
   - Right-click on it → **Start**
   - Set **Startup type** to **"Automatic"** (so it starts on boot)

---

## Step 11: Connect in pgAdmin

Now go back to pgAdmin:

1. Click **"Add New Server"** again
2. **General** tab:
   - Name: `PostgreSQL`
3. **Connection** tab:
   - Host: `localhost`
   - Port: `5432`
   - Database: `postgres`
   - Username: `postgres`
   - Password: **The password you set during installation**
   - ✅ Check "Save password"
4. Click **"Save"**

It should connect successfully! ✅

---

## Troubleshooting

### "Service won't start"
- Make sure no other application is using port 5432
- Check Windows Event Viewer for errors
- Try restarting your computer

### "Forgot password"
- You may need to reset it or reinstall
- Or check if you saved it during installation

### "Port 5432 already in use"
- Another PostgreSQL instance might be running
- Or another application is using that port
- Change the port in PostgreSQL config (advanced)

---

## After Successful Connection

Once connected, you can proceed with:
1. Creating the `education_platform` database
2. Running the schema.sql file

Let me know when PostgreSQL is installed and we'll continue!


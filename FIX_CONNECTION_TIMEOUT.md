# Fix PostgreSQL Connection Timeout

## Problem: "connection timeout expired"

This means PostgreSQL is either:
- Not installed
- Not running
- Running on a different port
- Blocked by firewall

---

## Solution 1: Check if PostgreSQL Service is Running

### Using Windows Services:

1. Press **Windows Key + R**
2. Type: `services.msc` and press Enter
3. Look for services starting with "postgresql" (e.g., "postgresql-x64-15")
4. Check the **Status** column:
   - If it says **"Running"** → Go to Solution 2
   - If it says **"Stopped"** → Right-click → **Start**
   - If you don't see any PostgreSQL service → PostgreSQL is not installed (Solution 3)

---

## Solution 2: Start PostgreSQL Service

### If service exists but is stopped:

1. In Services window, find PostgreSQL service
2. **Right-click** on it
3. Select **"Start"**
4. Wait a few seconds
5. Status should change to **"Running"**
6. Go back to pgAdmin and try connecting again

---

## Solution 3: Install PostgreSQL (If not installed)

If you don't see any PostgreSQL service, you need to install it:

1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer
3. During installation:
   - Remember the password you set for the `postgres` user
   - Make sure to install pgAdmin (usually included)
   - Default port is 5432 (keep it)
4. After installation, restart your computer (recommended)
5. Then try connecting in pgAdmin again

---

## Solution 4: Check Port Number

If PostgreSQL is running but still can't connect:

1. In Services, right-click PostgreSQL service → **Properties**
2. Check the path to see what port it's using
3. Or check PostgreSQL configuration file:
   - Usually at: `C:\Program Files\PostgreSQL\[version]\data\postgresql.conf`
   - Look for `port = 5432` (or another number)
4. Use that port number in pgAdmin connection settings

---

## Quick Check Commands (PowerShell)

Run these in PowerShell to check PostgreSQL:

```powershell
# Check if PostgreSQL service exists
Get-Service -Name "*postgresql*"

# Check if port 5432 is in use
netstat -an | findstr "5432"
```

---

## After Fixing:

Once PostgreSQL is running:
1. Go back to pgAdmin
2. Try connecting again with:
   - Host: `localhost`
   - Port: `5432`
   - Username: `postgres`
   - Password: (your PostgreSQL password)

Let me know what you find!


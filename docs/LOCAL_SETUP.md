# Local Setup (No Docker)

## Start MySQL
Start the MySQL service from Windows Services or MySQL Installer. In MySQL Workbench, connect to the local instance and execute `database/schema.sql`.

## Start the API
In terminal 1:
```powershell
cd server
Copy-Item .env.example .env
npm install
npm run seed
npm run dev
```
Edit `server/.env` and enter the password configured for your MySQL user before running the seed.

## Start the frontend
In terminal 2:
```powershell
cd client
Copy-Item .env.example .env
npm install
npm run dev
```
Open http://localhost:5173.

## Stop
Press Ctrl+C in both terminals. MySQL can remain running as a Windows service.

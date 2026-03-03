@echo off
echo Starting Backend Database Server...
start "Backend API (Port 3001)" cmd /k "node backend/server.cjs"
timeout /t 2 /nobreak >nul

echo Starting Main Redesign...
start "Main Website (Port 5173)" cmd /k "npm run dev -- --port 5173"

echo Starting Legacy Version...
start "Legacy Website (Port 5174)" cmd /k "cd legacy && npm run dev -- --port 5174"

echo Starting Golden Version...
start "Golden Website (Port 5175)" cmd /k "cd golden && npm run dev -- --port 5175"

echo Starting Estrella Version...
start "Estrella Website (Port 5176)" cmd /k "cd estrella && npm run dev -- --port 5176"

echo Starting Tangerino Replica...
start "Tangerino Website (Port 5180)" cmd /k "cd tangerino && npm run dev -- --port 5180"

echo All servers have been launched in separate windows!
exit

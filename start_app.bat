@echo off
echo Starting Distraction-Free Writing App...

echo Starting Backend...
cd backend
start "Backend Server" cmd /k "node server.js"
cd ..

echo Starting Frontend...
cd frontend
start "Frontend Client" cmd /k "npm run dev"
cd ..
:: Open localhost in default browser
start http://localhost:5173


echo App started! Check the opened windows.

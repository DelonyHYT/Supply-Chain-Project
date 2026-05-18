@echo off
echo [1/2] Installing Frontend Dependencies (Node.js required)...
npm install

echo [2/2] Starting React Development Server on http://localhost:3000 ...
echo Press Ctrl+C to stop the server.
npm run dev

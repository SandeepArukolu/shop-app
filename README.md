# Shop (React + Bootstrap 5.3)

Login, registration, and a dashboard with a collapsible side navigation.

## Run
    npm install
    npm start                                 # dev server on http://localhost:5174
    node node_modules/vite/bin/vite.js build  # production build


Login calls ClaudeApi (POST /api/auth/login) through the Vite proxy in vite.config.js. Start ClaudeApi with its "https" profile first (https://localhost:7100), or set VITE_API_TARGET in .env.local.
Registration calls POST /api/auth/register, then signs the new user in (src/auth.jsx).

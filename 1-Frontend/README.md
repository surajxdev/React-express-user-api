# React + Express User API

A small full-stack project I built while learning how a React frontend talks to an Express backend.

## What it does
- Enter a user id in the input and click the button
- React sends a request with Axios
- Express looks the user up and sends back JSON
- The name and age are shown on the page

## What I learned
- Building routes in Express (`/api/User` and `/api/User/:id`)
- `req.params` and why URL values are always strings
- Fetching data with Axios, `useState` and `useEffect`
- CORS and how a Vite proxy avoids it
- Debugging 404 and 502 errors by reading the console and terminal

## Tech
React, Vite, Axios, Node.js, Express

## Run it

Backend:
    cd 2-Backend
    npm install
    npm run start

Frontend (in a second terminal):
    cd 1-Frontend
    npm install
    npm run dev

Open http://localhost:5173
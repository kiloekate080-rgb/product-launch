# Product Launch

Express server + MongoDB Atlas. Contact form messages are saved to the `contacts` collection.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and put in your Atlas connection string.
3. `npm start` and open http://localhost:3000

## Deploy on Render
- New > Web Service > connect this GitHub repo
- Build command: `npm install`
- Start command: `npm start`
- Environment variable: `MONGODB_URI` (your Atlas string)

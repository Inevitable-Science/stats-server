# Web3 Analytics API

This is a Web3 analytics server built with Express, integrating on-chain DAO, token, and treasury data. It uses Infura, Alchemy, Zapper, and MongoDB to aggregate and serve analytics for DAOs.

## 📦 Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` with the following keys:

   ```
   INFURA_KEY=...
   ALCHEMY_KEY=...
   ZAPPER_KEY=...
   DISCORD_WEBHOOK_URL=...
   MONGO_URI=...
   X_API_KEY=...
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

---

## 📊 API Routes

### 📁 DAOs

- `GET /daos`  
  Fetch a list of tracked DAOs.

### 📈 Charts

- `GET /chart/dao-days`  
  Get DAO market chart data.
  
- `GET /ohlc/dao-days`  
  Get OHLC chart data.
  
- `GET /charts/holders/:token`  
  Get historical holder data for a token.
  
- `GET /charts/treasury/:dao`  
  Get DAO treasury value over time.

### 🧠 DAO Details

- `GET /dao/:dao`  
  Get metadata and info for a specific DAO.
  
- `GET /token/:token`  
  Get token info and stats.
  
- `GET /treasury/:dao`  
  Get current DAO treasury breakdown.

---

## 🔄 Stats Refresh (use with care)

- `POST /treasury/refresh/:dao`  
  Refresh treasury data manually.

- `POST /token/refresh/:dao`  
  Refresh token stats manually.

---

## ⏱️ Cron Jobs

- Daily stats refresh runs automatically for treasuries and tokens.

---

## 📡 Dependencies

- Express
- TypeScript
- Web3 (ethers.js)
- MongoDB
- Axios

---

## 📬 Webhook Integration

Alerts and logs can be sent via Discord using the `DISCORD_WEBHOOK_URL` key.

---

**Note**: This project is intended for backend use. All routes return JSON responses suitable for frontend dashboards or analytics tools.

### Daily X follower refresh

TwitterAPI.io has shut down. To opt into paid profile lookups, set
`X_FOLLOWERS_PROVIDER=blipbird` and `BLIPBIRD_API_KEY` together and restart.
Keep `X_API_KEY` set separately for the inbound webhook. Never put the
profile lookup credential in that field. The daily job performs a lookup
per distinct tracked handle. Remove the two new settings to revert to
the original lookup configuration. Webhook delivery is outside this change.

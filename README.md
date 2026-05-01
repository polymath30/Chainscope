# ChainScope

ChainScope is a developer-focused dashboard for Ethereum wallet inspection and ERC20 token analytics.

## Features

- Responsive dark developer-style dashboard
- Wallet address input and analysis section
- ETH balance overview card
- USDT token analysis with total supply
- ETH ↔ Wei conversion panel
- Live activity feed for transfer events
- Backend API serving structured JSON responses

## Usage

Install dependencies:

```bash
npm install
```

Run the app in development mode:

```bash
node server.js
npm run dev
```

Build and serve static assets:

```bash
npm run build
npm start
```

## Backend API

The dashboard fetches data from the backend API at:

- `/api/status`
- `/api/wallet/:address`

## What the dashboard shows

- wallet address and shortened identifier
- ETH balance in a clean developer UI
- token name and formatted USDT total supply
- example ETH-to-Wei conversions
- a scrollable live transfer activity feed

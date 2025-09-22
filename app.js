/**
 * Mock WebSocket Server for Real-Time Market Data
 * -----------------------------------------------
 * A simple Node.js + ws server that broadcasts random crypto market data.
 * Useful for demos, frontend interviews, or practicing with WebSockets.
 *
 * Features:
 * - Randomized market updates for multiple symbols
 * - JSON-encoded messages with realistic fields
 *
 * Run:
 *   npm install ws
 *   node server.ts
 *
 * Connect from client:
 *   const ws = new WebSocket("ws://localhost:8080");
 */

import { WebSocketServer, WebSocket } from "ws";

const PORT = process.env.PORT || 9000;
const INTERVAL = +(process.env.INTERVAL || 100);
const SYMBOLS = (process.env.SYMBOLS || "BTC,ETH,SOL,ADA,XRP").split(",");

function randomMarketUpdate(symbol) {
    return {
        type: "market",
        symbol,
        price: +(Math.random() * 50000 + 1000).toFixed(2), // random price
        change24h: +(Math.random() * 20 - 10).toFixed(2), // -10% to +10%
        volume24h: +(Math.random() * 1000000).toFixed(0), // random volume
        ts: Date.now(),
    };
}

const wss = new WebSocketServer({ port: +PORT });

wss.on("connection", (ws) => {
    console.log("🔌 Client connected");

    const interval = setInterval(() => {
        const update = randomMarketUpdate(
            SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
        );
        ws.send(JSON.stringify(update));
    }, INTERVAL);

    ws.on("close", () => {
        clearInterval(interval);
        console.log("Client disconnected");
    });
});

console.log(`WebSocket server running at ws://localhost:${PORT}`);

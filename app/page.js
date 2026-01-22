"use client";

import { useEffect, useState } from "react";

const TOTAL_SUPPLY = 10_000_000_000; // 10B ZAMA

export default function Home() {
  const [investment, setInvestment] = useState(300);
  const [bidPrice, setBidPrice] = useState(0.03);
  const [clearingPrice, setClearingPrice] = useState(0.025);
  const [tokensReceived, setTokensReceived] = useState(10000);
  const [binancePrice, setBinancePrice] = useState(null);

  // 🔄 Auto-refresh Binance pre-market price
  useEffect(() => {
    const fetchPrice = () => {
      fetch("https://fapi.binance.com/fapi/v1/premiumIndex?symbol=ZAMAUSDT")
        .then(res => res.json())
        .then(data => setBinancePrice(Number(data.markPrice)))
        .catch(() => setBinancePrice(null));
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 2000);
    return () => clearInterval(interval);
  }, []);

  // 🔢 Calculations
  const allocatedCost =
    bidPrice >= clearingPrice
      ? tokensReceived * clearingPrice
      : 0;

  const refund =
    bidPrice < clearingPrice
      ? investment
      : Math.max(investment - allocatedCost, 0);

  const totalSellValue =
    binancePrice && bidPrice >= clearingPrice
      ? tokensReceived * binancePrice
      : 0;

  const profit =
    bidPrice >= clearingPrice
      ? totalSellValue + refund - investment
      : refund - investment;

  const fdv =
    binancePrice ? binancePrice * TOTAL_SUPPLY : 0;

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>ZAMA Auction Calculator 🔥</h1>

      <div style={styles.card}>
        <label>Investment ($)</label>
        <input
          style={styles.input}
          type="number"
          value={investment}
          onChange={e => setInvestment(Number(e.target.value))}
        />

        <label>Your Bid Price ($)</label>
        <input
          style={styles.input}
          type="number"
          step="0.0001"
          value={bidPrice}
          onChange={e => setBidPrice(Number(e.target.value))}
        />

        <label>Expected Clearing Price ($)</label>
        <input
          style={styles.input}
          type="number"
          step="0.0001"
          value={clearingPrice}
          onChange={e => setClearingPrice(Number(e.target.value))}
        />

        <label>Tokens Received</label>
        <input
          style={styles.input}
          type="number"
          value={tokensReceived}
          onChange={e => setTokensReceived(Number(e.target.value))}
        />
      </div>

      <div style={styles.card}>
        <p>Binance Pre-Price: <b>${binancePrice?.toFixed(4) || "—"}</b></p>
        <p>Allocated Cost: <b>${allocatedCost.toFixed(2)}</b></p>
        <p>Refund: <b>${refund.toFixed(2)}</b></p>
        <p>Total Sell Value: <b>${totalSellValue.toFixed(2)}</b></p>
        <p style={{ color: profit >= 0 ? "#00ff9c" : "#ff4d4d" }}>
          Profit: <b>${profit.toFixed(2)}</b>
        </p>
        <p>FDV @ Binance Price: <b>${fdv.toLocaleString()}</b></p>
      </div>

      <footer style={styles.footer}>
        Made by{" "}
        <a
          href="https://x.com/aizen0x5"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.twitter}
        >
          aizen0x5
        </a>
      </footer>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#000",
    color: "#fff",
    padding: "40px",
    fontFamily: "Inter, sans-serif",
  },
  title: {
    textAlign: "center",
    color: "#00eaff",
    marginBottom: "30px",
    fontSize: "28px",
  },
  card: {
    maxWidth: "440px",
    margin: "22px auto",
    background: "#0f0f0f",
    padding: "24px",
    borderRadius: "14px",
    display: "grid",
    gap: "14px",
    boxShadow: "0 0 25px rgba(0,234,255,0.08)",
  },
  input: {
    height: "48px",
    padding: "0 14px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #333",
    background: "#111",
    color: "#fff",
  },
  footer: {
    marginTop: "50px",
    textAlign: "center",
    fontSize: "14px",
    color: "#888",
  },
  twitter: {
    color: "#00eaff",
    fontWeight: "600",
    textDecoration: "none",
  },
};

"use client";
import { useEffect, useState } from "react";

const TOTAL_SUPPLY = 10_000_000_000; // 10B ZAMA

export default function Home() {
  const [price, setPrice] = useState(null);
  const [tokens, setTokens] = useState("");
  const [investment, setInvestment] = useState("");

  useEffect(() => {
    const fetchPrice = () => {
      fetch("https://fapi.binance.com/fapi/v1/premiumIndex?symbol=ZAMAUSDT")
        .then(res => res.json())
        .then(data => setPrice(Number(data.markPrice)))
        .catch(() => setPrice(null));
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 2000);
    return () => clearInterval(interval);
  }, []);

  const totalSellingPrice =
    tokens && price ? tokens * price : 0;

  const profit =
    investment ? totalSellingPrice - investment : 0;

  const fdv =
    price ? price * TOTAL_SUPPLY : 0;

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>ZAMA Futures Calculator</h1>

      <p style={styles.subtext}>
        Live Futures Price:{" "}
        <span style={styles.neon}>
          {price ? `$${price}` : "Loading..."}
        </span>
      </p>

      <input
        type="number"
        placeholder="Investment Value (USDT)"
        value={investment}
        onChange={e => setInvestment(e.target.value)}
        style={styles.input}
      />

      <input
        type="number"
        placeholder="ZAMA Tokens You Have"
        value={tokens}
        onChange={e => setTokens(e.target.value)}
        style={styles.input}
      />

      <div style={styles.card}>
        <p>
          💵 Total Selling Price<br />
          <span style={styles.value}>
            ${totalSellingPrice.toFixed(2)}
          </span>
        </p>

        <p>
          🟢 Profit<br />
          <span
            style={{
              ...styles.value,
              color: profit >= 0 ? "#00ff9c" : "#ff4d4d"
            }}
          >
            ${profit.toFixed(2)}
          </span>
        </p>

        <p>
          🏦 FDV<br />
          <span style={styles.value}>
            ${(fdv / 1_000_000).toFixed(2)}M
          </span>
        </p>
      </div>

      <p style={styles.footer}>
        Auto refresh every 2s · FDV based on 10B supply
      </p>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#050b14",
    color: "#e5f6ff",
    padding: 24,
    maxWidth: 420,
    margin: "0 auto",
    fontFamily: "Inter, system-ui"
  },
  title: {
    color: "#00eaff",
    textAlign: "center",
    marginBottom: 10
  },
  subtext: {
    textAlign: "center",
    fontSize: 14,
    marginBottom: 20
  },
  neon: {
    color: "#00ff9c",
    fontWeight: "bold"
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid #0ff",
    background: "#020710",
    color: "#e5f6ff",
    outline: "none"
  },
  card: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    background: "linear-gradient(145deg, #07162a, #020814)",
    boxShadow: "0 0 20px rgba(0,255,255,0.15)"
  },
  value: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#00eaff"
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    opacity: 0.6,
    marginTop: 20
  }
};

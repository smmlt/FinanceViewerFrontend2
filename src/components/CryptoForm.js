"use client";

import React, { useState } from "react";
import CryptoResult from "./CryptoResult";

const CryptoForm = () => {
  const [address, setAddress] = useState("");
  const [blockchain, setBlockchain] = useState("eth");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // fetch идёт на наш серверный роут proxy
      const response = await fetch(
        `/api/balance?currency=${blockchain.toUpperCase()}&address=${address}`
      );

      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }

      const data = await response.json();
      setResult(data.result); // результат из JSON { result: 55785 }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="text"
          placeholder="Введите крипто-адрес"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            outline: "none",
            color: "#000",
            backgroundColor: "#fff",
          }}
        />
        <select
          value={blockchain}
          onChange={(e) => setBlockchain(e.target.value)}
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: "#fff",
            color: "#333",
          }}
        >
          <option value="btc" style={{ color: "#333" }}>BTC</option>
          <option value="eth" style={{ color: "#333" }}>ETH</option>
          <option value="sol" style={{ color: "#333" }}>SOL</option>
        </select>
        <button
          type="submit"
          style={{
            padding: "12px",
            fontSize: "16px",
            cursor: "pointer",
            backgroundColor: "#4a90e2",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            transition: "background-color 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#357ABD")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#4a90e2")}
        >
          Получить информацию
        </button>
      </form>

      {loading && <p style={{ marginTop: "20px", textAlign: "center" }}>Загрузка...</p>}
      {error && (
        <p style={{ marginTop: "20px", color: "#d9534f", textAlign: "center", fontWeight: "bold" }}>
          {error}
        </p>
      )}
      {result !== null && <CryptoResult data={{ balance: result }} />}
    </div>
  );
};

export default CryptoForm;

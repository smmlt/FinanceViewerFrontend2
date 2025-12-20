"use client";

import React, { useEffect, useState } from "react";
import { fetchCryptos } from "../utils/fetchCryptos";

const CryptoCards = () => {
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCryptos = async () => {
      try {
        const data = await fetchCryptos();
        setCryptos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadCryptos();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Загрузка криптовалют...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        marginTop: "30px",
      }}
    >
      {cryptos.map((crypto) => (
        <div
          key={crypto.id}
          style={{
            backgroundColor: "#fff",
            color: "#333",
            padding: "15px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img src={crypto.image} alt={crypto.name} style={{ width: "40px", height: "40px" }} />
            <h3 style={{ margin: 0 }}>{crypto.name} ({crypto.symbol.toUpperCase()})</h3>
          </div>
          <p>Цена: ${crypto.current_price.toLocaleString()}</p>
          <p>Капитализация: ${crypto.market_cap.toLocaleString()}</p>
          <p>Объем торгов: ${crypto.total_volume.toLocaleString()}</p>
          <p>24ч максимум: ${crypto.high_24h.toLocaleString()}</p>
          <p>24ч минимум: ${crypto.low_24h.toLocaleString()}</p>
          <p>Доступно (total_supply): {crypto.total_supply?.toLocaleString() || "N/A"}</p>
          <p>Максимальное (max_supply): {crypto.max_supply?.toLocaleString() || "N/A"}</p>
        </div>
      ))}
    </div>
  );
};

export default CryptoCards;

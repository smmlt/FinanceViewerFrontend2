"use client";

import React from "react";
import CryptoForm from "../components/CryptoForm";
import CryptoCards from "../components/CryptoCards"; // если используешь карточки криптовалют

const Page = () => {
  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "50px auto",
        fontFamily: "Arial, sans-serif",
        padding: "0 20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#f0f2f5",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          marginBottom: "40px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Проверка крипто-адреса</h2>
        <CryptoForm />
      </div>

      <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Топ криптовалют</h2>
      <CryptoCards />
    </div>
  );
};

export default Page;

import React from "react";

const CryptoResult = ({ data }) => {
  return (
    <div
      style={{
        marginTop: "25px",
        backgroundColor: "#fff",
        padding: "15px",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        color: "#222",
        wordBreak: "break-word",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>Информация по кошельку:</h3>
      <pre style={{ margin: 0 }}>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default CryptoResult;

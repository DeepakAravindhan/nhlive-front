import React, { useEffect, useState } from "react";

const Loader = () => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "#000", // Pure black (brand background)
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        zIndex: 9999,
        opacity: fadeOut ? 0 : 1,
        visibility: fadeOut ? "hidden" : "visible",
        transition: "opacity 1s ease, visibility 1s ease",
      }}
    >
      {/* Rotating Gold Ring */}
      <div
        style={{
          position: "relative",
          width: "170px",
          height: "170px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Gold Gradient Ring */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            border: "5px solid rgba(244,192,46,0.3)",
            borderTop: "5px solid #F4C02E",      // bright gold
            borderRight: "5px solid #A6781F",    // deep gold
            animation: "spin 1.2s linear infinite",
          }}
        ></div>

        {/* Logo (bigger for better visibility) */}
        <img
          src="/logo2.png"
          alt="NH LiveSpace Logo"
          style={{
            width: "95px",
            height: "95px",
            borderRadius: "50%",
            objectFit: "contain",
            zIndex: 2,
          }}
        />
      </div>

      {/* Brand Name */}
      <h2
        style={{
          marginTop: "25px",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 600,
          letterSpacing: "2px",
          fontSize: "1.8rem",
          color: "#F4C02E", // premium gold
        }}
      >
        NH <span style={{ color: "#fff" }}>LiveSpace</span>
      </h2>

      {/* Spin Animation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Loader;

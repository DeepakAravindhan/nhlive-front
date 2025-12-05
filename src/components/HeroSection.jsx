import React from "react";

const HeroSection = () => (
  <section
    id="home"
    style={{
      height: "100vh",
      backgroundColor: "#000", // black like the logo
      backgroundImage:
        "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2070&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      textAlign: "center",
      color: "#fff",
      padding: "0 20px",
    }}
  >
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          fontSize: "3.5rem",
          marginBottom: "20px",
          background: "linear-gradient(to right, #F4C02E, #A6781F)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          fontWeight: "700",
        }}
      >
        Building Your Vision With Precision
      </h1>

      <p
        style={{
          fontSize: "1.2rem",
          marginBottom: "30px",
          color: "#ffffff",
          opacity: 0.9,
        }}
      >
        With over a decade of experience, we deliver exceptional construction
        services that stand the test of time.
      </p>

      <a
        href="#contact"
        style={{
          display: "inline-block",
          padding: "12px 28px",
          background:
            "linear-gradient(90deg, #F4C02E 0%, #A6781F 100%)", // gold gradient like the logo
          color: "#000",
          fontWeight: "700",
          borderRadius: "6px",
          textDecoration: "none",
          transition: "0.3s",
        }}
        onMouseOver={(e) => {
          e.target.style.transform = "translateY(-3px)";
          e.target.style.boxShadow = "0 8px 20px rgba(255, 200, 50, 0.3)";
        }}
        onMouseOut={(e) => {
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = "none";
        }}
      >
        Get Quote
      </a>
    </div>
  </section>
);

export default HeroSection;

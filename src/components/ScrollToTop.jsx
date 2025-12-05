import React, { useState, useEffect } from "react";
import { FaChevronUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  // show button after scroll
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // smooth scroll top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const gold = "#F4C02E";
  const darkGold = "#A6781F";

  return (
    <>
      <button
        onClick={scrollToTop}
        className="scroll-btn"
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          width: "55px",
          height: "55px",
          background: `linear-gradient(145deg, ${gold}, ${darkGold})`,
          color: "#000",
          border: "none",
          borderRadius: "50%",
          display: visible ? "flex" : "none",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
          transition: "all 0.3s ease",
          zIndex: 1000,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.55)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.4)";
        }}
      >
        <FaChevronUp size={22} />
      </button>

      {/* Inline CSS for mobile responsiveness */}
      <style>
        {`
          @media (max-width: 768px) {
            .scroll-btn {
              width: 48px !important;
              height: 48px !important;
              bottom: 20px !important;
              right: 20px !important;
            }
          }
        `}
      </style>
    </>
  );
};

export default ScrollToTop;

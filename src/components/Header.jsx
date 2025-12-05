import React, { useState, useEffect } from "react";
import "../App.css";

const Header = () => {
  const [isActive, setIsActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsActive(!isActive);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const gold = "#F4C02E";

  return (
    <header
      id="header"
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 1000,
        transition: "all 0.4s ease",
        background: scrolled
          ? "rgba(0, 0, 0, 0.45)" // transparent on scroll
          : "#000",                // solid black at top
        backdropFilter: scrolled ? "blur(8px)" : "none", // smooth glass effect
        boxShadow: scrolled ? "0 4px 15px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="container">
        <nav
          className="navbar"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 0",
          }}
        >
          {/* LOGO */}
          <a
            href="#home"
            className="logo"
            style={{
              display: "flex",
              alignItems: "center",
              color: "#fff",
              fontWeight: 700,
              fontSize: "1.7rem",
            }}
          >
            <img
              src="logo2.png"
              alt="NH LiveSpace Logo"
              style={{
                width: "90px",
                height: "70px",
                objectFit: "contain",
                marginRight: "12px",
              }}
            />
            NH <span style={{ color: gold }}>LiveSpace</span>
          </a>

          {/* NAV LINKS */}
          <ul
            className={`nav-links ${isActive ? "active" : ""}`}
            style={{
              display: "flex",
              listStyle: "none",
              gap: "30px",
            }}
          >
            {["Home", "Services", "Clients", "About", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsActive(false)}
                  className="header-link"
                  style={{
                    color: "#fff",
                    fontWeight: 500,
                    position: "relative",
                    transition: "0.3s",
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* HAMBURGER ICON */}
          <button
            className="hamburger"
            onClick={toggleMenu}
            style={{
              display: "none",
              background: "none",
              border: "none",
              color: gold,
              fontSize: "1.9rem",
              cursor: "pointer",
            }}
          >
            <i className={`fas ${isActive ? "fa-times" : "fa-bars"}`}></i>
          </button>
        </nav>
      </div>

      {/* MOBILE STYLES */}
      <style>
        {`
          .header-link:hover {
            color: ${gold} !important;
          }

          @media (max-width: 768px) {
            .hamburger {
              display: block !important;
            }

            .nav-links {
              position: fixed;
              top: 80px;
              right: -100%;
              width: 100%;
              height: calc(100vh - 80px);
              background: rgba(0,0,0,0.85);
              backdrop-filter: blur(10px);
              flex-direction: column;
              align-items: center;
              justify-content: flex-start;
              padding-top: 40px;
              transition: 0.4s ease;
              gap: 25px !important;
              z-index: 999;
            }

            .nav-links.active {
              right: 0;
            }

            .nav-links a {
              font-size: 1.3rem !important;
              color: #fff !important;
            }

            .nav-links a:hover {
              color: ${gold} !important;
            }
          }
        `}
      </style>
    </header>
  );
};

export default Header;

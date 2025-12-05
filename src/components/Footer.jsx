import React from "react";

const Footer = () => {
  const gold = "#F4C02E";
  const darkGold = "#A6781F";

  const styles = {
    footer: {
      background: "#000",
      color: "#ccc",
      padding: "60px 0 20px",
      marginTop: "5px",
    },
    container: {
      width: "90%",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    content: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "50px",
      marginBottom: "40px",
    },
    footerLogo: {
      fontSize: "1.8rem",
      fontWeight: 700,
      display: "flex",
      alignItems: "center",
      marginBottom: "15px",
      color: "#fff",
    },
    goldText: {
      background: `linear-gradient(to right, ${gold}, ${darkGold})`,
      WebkitBackgroundClip: "text",
      color: "transparent",
      marginLeft: "5px",
    },
    aboutText: {
      marginBottom: "20px",
      color: "#bbb",
      fontSize: "1rem",
      lineHeight: 1.6,
    },
    linksTitle: {
      fontSize: "1.3rem",
      fontWeight: 600,
      marginBottom: "15px",
      color: "#fff",
    },
    underline: {
      width: "40px",
      height: "3px",
      background: gold,
      borderRadius: "5px",
    },
    bottom: {
      textAlign: "center",
      paddingTop: "20px",
      borderTop: "1px solid rgba(255,255,255,0.12)",
      color: "#aaa",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div className="footer-content" style={styles.content}>

          {/* ---------- LEFT SECTION ---------- */}
          <div>
            <div style={styles.footerLogo}>
              <img
                src="/logo2.png"
                alt="NH LiveSpace Logo"
                style={{
                  width: "65px",
                  height: "65px",
                  objectFit: "contain",
                  marginRight: "10px",
                }}
              />
              NH <span style={styles.goldText}>LiveSpace</span>
            </div>

            <p style={styles.aboutText}>
              Building excellence with precision and innovation since 2010.
            </p>

            {/* SOCIAL ICONS */}
            <div style={{ display: "flex", gap: "14px" }}>
              <a href="#" className="social-icon facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-icon instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-icon linkedin">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="social-icon twitter">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>

          {/* ---------- RIGHT SECTION: QUICK LINKS ---------- */}
          <div>
            <h3 style={styles.linksTitle}>Quick Links</h3>
            <div style={styles.underline}></div>

            <ul style={{ marginTop: "20px", listStyle: "none", padding: 0 }}>
              {["Home", "Services", "Clients", "About", "Contact"].map((item) => (
                <li key={item} style={{ marginBottom: "12px" }}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="footer-link"
                    style={{
                      color: "#bbb",
                      textDecoration: "none",
                      fontSize: "1rem",
                      display: "inline-block",
                      position: "relative",
                      transition: "0.3s",
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- FOOTER BOTTOM ---------- */}
        <div style={styles.bottom}>
          © 2025 NH LiveSpace. All Rights Reserved.
        </div>

        {/* ---------- INLINE STYLE FOR HOVER & BRAND COLORS ---------- */}
        <style>
          {`
            /* SOCIAL ICONS – BRAND COLORS ON HOVER + CLICK */
            .social-icon {
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background: rgba(255,255,255,0.08);
              display: flex;
              align-items: center;
              justify-content: center;
              color: #fff;
              font-size: 1.1rem;
              transition: 0.3s ease;
              text-decoration: none;
            }

            .social-icon.facebook:hover,
            .social-icon.facebook:active {
              background: #1877F2;
              color: #fff;
            }

            .social-icon.instagram:hover,
            .social-icon.instagram:active {
              background: radial-gradient(circle at 30% 107%,
                #fdf497 0%, #fdf497 5%, #fd5949 45%,
                #d6249f 60%, #285AEB 90%);
              color: #fff;
            }

            .social-icon.linkedin:hover,
            .social-icon.linkedin:active {
              background: #0A66C2;
              color: #fff;
            }

            .social-icon.twitter:hover,
            .social-icon.twitter:active {
              background: #1DA1F2;
              color: #fff;
            }


            /* FOOTER LINKS – LEFT ARROW SLIDE EFFECT */
            .footer-link {
              position: relative;
              padding-left: 0;
              transition: padding-left 0.3s ease, color 0.3s ease;
            }

            .footer-link::before {
              content: "→";
              position: absolute;
              left: -25px;
              opacity: 0;
              color: ${gold};
              font-size: 1rem;
              transition: all 0.3s ease;
            }

            .footer-link:hover {
              color: ${gold};
              padding-left: 8px;
            }

            .footer-link:hover::before {
              left: -18px;
              opacity: 1;
            }


            /* RESPONSIVE FOOTER */
            @media (max-width: 768px) {
              .footer-content {
                grid-template-columns: 1fr !important;
                text-align: center;
              }
              .footer-link::before {
                left: -20px;
              }
              .footer-link:hover::before {
                left: -14px;
              }
            }
          `}
        </style>
      </div>
    </footer>
  );
};

export default Footer;

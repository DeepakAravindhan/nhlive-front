import React from "react";

import bottling from "../assets/cbs.png";
import kone from "../assets/kone.jpg";
import seeb from "../assets/seeb.png";
import omanair from "../assets/omanair.png";
import shades from "../assets/3shades.jpg";
import bird from "../assets/bird.jpg";
import isha from "../assets/isha.png";
import emirates from "../assets/emirates.jpg";
import singapore from "../assets/singapore.jpg";
import mauritius from "../assets/mauritius.jpg";
import fitsair from "../assets/fitsair.png";
import srilankan from "../assets/srilankan.jpg";

const logos = [
  bottling,
  kone,
  seeb,
  omanair,
  shades,
  bird,
  isha,
  emirates,
  singapore,
  mauritius,
  fitsair,
  srilankan,
];

const Clients = () => {
  const styles = {
    section: {
      padding: "70px 0",
      background: "#fff",
      overflow: "hidden",
      textAlign: "center",
    },
    title: {
      fontSize: "2.4rem",
      fontWeight: "700",
      marginBottom: "10px",
      color: "#000",
      marginTop: "30px",
    },
    underline: {
      width: "90px",
      height: "4px",
      background: "linear-gradient(to right, #F4C02E, #A6781F)",
      margin: "0 auto 40px auto",
      borderRadius: "5px",
    },
    wrapper: {
      width: "100%",
      overflow: "hidden",
      whiteSpace: "nowrap",
      position: "relative",
    },
    scroll: {
      display: "inline-flex",
      gap: "60px",
      animation: "scrollLeft 22s linear infinite",
    },
    logoBox: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minWidth: "180px",
      height: "130px",
      padding: "10px",
    },
    logoImg: {
      maxHeight: "110px",
      width: "auto",
      objectFit: "contain",
      transition: "transform 0.3s ease",
    },
  };

  return (
    <section id="clients" style={styles.section}>
      {/* Keyframes + Media Queries */}
      <style>
        {`
          @keyframes scrollLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          img:hover {
            transform: scale(1.08);
          }

          /* Tablet */
          @media (max-width: 992px) {
            .clients-title {
              font-size: 2rem !important;
            }
          }

          /* Mobile */
          @media (max-width: 768px) {
            .client-box {
              min-width: 130px !important;
              height: 100px !important;
            }
            .client-img {
              max-height: 80px !important;
            }
          }

          /* Small Mobile */
          @media (max-width: 480px) {
            .clients-title {
              font-size: 1.7rem !important;
            }
            .client-box {
              min-width: 110px !important;
              height: 80px !important;
            }
            .client-img {
              max-height: 60px !important;
            }
          }
        `}
      </style>

      <h2 className="clients-title" style={styles.title}>Our Clients</h2>
      <div style={styles.underline}></div>

      <div style={styles.wrapper}>
        <div style={styles.scroll}>
          {logos.map((logo, i) => (
            <div className="client-box" style={styles.logoBox} key={i}>
              <img className="client-img" src={logo} alt="Client Logo" style={styles.logoImg} />
            </div>
          ))}

          {/* Duplicate for infinite loop */}
          {logos.map((logo, i) => (
            <div className="client-box" style={styles.logoBox} key={`dup-${i}`}>
              <img className="client-img" src={logo} alt="Client Logo" style={styles.logoImg} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;

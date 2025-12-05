import React, { useState } from "react";
import Apartment from "../assets/apartments.webp";
import luxury from "../assets/luxury-home.jpg";
import office from "../assets/office-complex.jpg";
import modern from "../assets/modern-residenc.jpg";
import corporate from "../assets/corporate-interior.jpg";
import retail from "../assets/retail-space.jpg";

const projects = [
  {
    img: modern,
    title: "Modern Residence",
    text: "Contemporary home with sustainable features",
  },
  {
    img: office,
    title: "Office Complex",
    text: "Multi-story commercial building",
  },
  {
    img: luxury,
    title: "Luxury Villa",
    text: "Custom-designed waterfront property",
  },
  {
    img: retail,
    title: "Retail Space",
    text: "Modern with premium finishes",
  },
  {
    img: Apartment,
    title: "Apartment Building",
    text: "Multi-unit residential complex",
  },
  {
  img: corporate,
  title: "Corporate Interior",
  text: "Modern and functional workspace design for offices",
},

];

const Projects = () => {
  const [lightbox, setLightbox] = useState(null);

  const styles = {
    section: {
      padding: "80px 0",
      background: "#fff",
      color: "#0d2538",
    },
    container: {
      width: "90%",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    title: {
      textAlign: "center",
      marginBottom: "50px",
      position: "relative",
      fontSize: "2.5rem",
      fontWeight: "600",
    },
    titleUnderline: {
      content: '""',
      display: "block",
      width: "80px",
      height: "4px",
      background: "#ffc107",
      margin: "10px auto 0",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "20px",
    },
    card: {
      position: "relative",
      borderRadius: "8px",
      overflow: "hidden",
      height: "300px",
      cursor: "pointer",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },
    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.4s ease",
    },
    overlay: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(13,37,56,0.8)",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      opacity: 0,
      transition: "opacity 0.4s ease",
      padding: "20px",
      textAlign: "center",
    },
    overlayVisible: {
      opacity: 1,
    },
    lightbox: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.8)",
      zIndex: 2000,
    },
    lightboxContent: {
      position: "relative",
      maxWidth: "90%",
      maxHeight: "90%",
    },
    lightboxImg: {
      width: "100%",
      height: "auto",
      borderRadius: "8px",
    },
    closeBtn: {
      position: "absolute",
      top: "-40px",
      right: 0,
      color: "#fff",
      fontSize: "2rem",
      cursor: "pointer",
    },
  };

  return (
    <>
      <section id="projects" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.title}>
            Our Projects
            <span style={styles.titleUnderline}></span>
          </div>

          <div style={styles.grid}>
            {projects.map((p, i) => (
              <div
                key={i}
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.querySelector("img").style.transform =
                    "scale(1.1)";
                  e.currentTarget.querySelector(".overlay").style.opacity = 1;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.querySelector("img").style.transform =
                    "scale(1)";
                  e.currentTarget.querySelector(".overlay").style.opacity = 0;
                }}
                onClick={() => setLightbox(p.img)}
              >
                <img src={p.img} alt={p.title} style={styles.image} />
                <div className="overlay" style={styles.overlay}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div style={styles.lightbox} onClick={() => setLightbox(null)}>
          <div style={styles.lightboxContent}>
            <span
              style={styles.closeBtn}
              onClick={() => setLightbox(null)}
            >
              &times;
            </span>
            <img src={lightbox} alt="Project" style={styles.lightboxImg} />
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;

import React, { useEffect, useState } from "react";

const About = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 992);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const counters = document.querySelectorAll(".stat-number");
    counters.forEach((counter) => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-count");
        const count = +counter.innerText;
        const speed = 200;
        const increment = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target + "+";
        }
      };
      updateCount();
    });
  }, []);

  // NEW Brand Colors
  const gold = "#F4C02E";
  const darkGold = "#A6781F";

  const styles = {
    section: {
      background: "#ffffff",
      padding: "80px 0",
      color: "#000",
    },
    container: {
      width: "90%",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    aboutContent: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "50px",
      alignItems: "center",
    },
    responsiveContent: {
      display: "flex",
      flexDirection: "column-reverse",
      gap: "40px",
    },
    aboutText: {
      fontFamily: "Poppins, sans-serif",
    },
    heading: {
      fontSize: "2.3rem",
      fontWeight: "700",
      background: `linear-gradient(to right, ${gold}, ${darkGold})`,
      WebkitBackgroundClip: "text",
      color: "transparent",
      marginBottom: "20px",
      marginTop: "30px",
    },
    paragraph: {
      color: "#444",
      marginBottom: "1rem",
      lineHeight: "1.7",
      fontSize: "1.05rem",
    },
    stats: {
      display: "flex",
      flexWrap: "wrap",
      gap: "35px",
      marginTop: "30px",
    },
    stat: {
      flex: "1 1 150px",
    },
    statNumber: {
      fontSize: "2.6rem",
      fontWeight: "700",
      background: `linear-gradient(to bottom, ${gold}, ${darkGold})`,
      WebkitBackgroundClip: "text",
      color: "transparent",
    },
    statText: {
      color: "#666",
      marginTop: "5px",
      fontSize: "1rem",
    },
    aboutImage: {
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    },
    image: {
      width: "100%",
      borderRadius: "10px",
    },
  };

  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        <div style={isMobile ? styles.responsiveContent : styles.aboutContent}>
          
          {/* Text Section */}
          <div style={styles.aboutText}>
            <h2 style={styles.heading}>About NH LiveSpace</h2>

            <p style={styles.paragraph}>
              Founded in 2010, NH LiveSpace has established itself as a leader
              in the construction industry, known for quality craftsmanship,
              attention to detail, and unwavering commitment to client
              satisfaction.
            </p>

            <p style={styles.paragraph}>
              Our team brings together top-tier expertise in architecture,
              engineering, and construction management to deliver projects that
              exceed expectations — on time and within budget.
            </p>

            {/* Stats */}
            <div style={styles.stats}>
              <div style={styles.stat}>
                <div className="stat-number" style={styles.statNumber} data-count="12">
                  0
                </div>
                <div style={styles.statText}>Years Experience</div>
              </div>

              <div style={styles.stat}>
                <div className="stat-number" style={styles.statNumber} data-count="250">
                  0
                </div>
                <div style={styles.statText}>Projects Completed</div>
              </div>

              <div style={styles.stat}>
                <div className="stat-number" style={styles.statNumber} data-count="50">
                  0
                </div>
                <div style={styles.statText}>Team Members</div>
              </div>
            </div>
          </div>

          {/* Image Section */}
          <div style={styles.aboutImage}>
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2070&q=80"
              alt="Construction Team"
              style={styles.image}
            />
          </div>
        </div>

        {/* Inline Media Queries */}
        <style>
          {`
            @media (max-width: 768px) {
              #about h2 {
                font-size: 2rem !important;
              }
              .stat-number {
                font-size: 2.2rem !important;
              }
            }

            @media (max-width: 480px) {
              #about h2 {
                font-size: 1.7rem !important;
              }
              .stat-number {
                font-size: 2rem !important;
              }
            }
          `}
        </style>
      </div>
    </section>
  );
};

export default About;

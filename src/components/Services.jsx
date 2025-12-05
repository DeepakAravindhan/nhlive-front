import {
  FaHome,
  FaBuilding,
  FaTools,
  FaDraftingCompass,
  FaHardHat,
  FaTruck,
} from "react-icons/fa";

const services = [
  {
    icon: <FaHome />,
    title: "Residential Construction",
    text: "We build beautiful, functional homes tailored to your lifestyle and preferences.",
  },
  {
    icon: <FaBuilding />,
    title: "Commercial Interiors",
    text: "From offices to retail spaces, we deliver commercial projects on time and within budget.",
  },
  {
    icon: <FaTools />,
    title: "Renovation & Remodeling",
    text: "Transform your existing space with our expert renovation and remodeling services.",
  },
  {
    icon: <FaDraftingCompass />,
    title: "Architectural Design",
    text: "Our design team creates innovative, functional spaces that inspire and delight.",
  },
  {
    icon: <FaHardHat />,
    title: "MEP & IT Works",
    text: "Comprehensive Mechanical, Electrical, Plumbing, and IT infrastructure solutions ensuring efficiency, safety, and seamless integration.",
  },
  {
    icon: <FaTruck />,
    title: "Consultation & Planning",
    text: "Get expert advice and comprehensive planning for your construction project.",
  },
];

const Services = () => {
  const styles = {
    section: {
      background: "#ffffff", // 100% WHITE BG
      padding: "80px 0",
      color: "#000",
    },
    container: {
      width: "90%",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    titleContainer: {
      textAlign: "center",
      marginBottom: "50px",
    },
    title: {
      fontSize: "2.5rem",
      fontWeight: "700",
      color: "#000", // TITLE BLACK
      marginBottom: "10px",
      marginTop: "30px",
    },
    underline: {
      width: "90px",
      height: "4px",
      margin: "0 auto",
      background: "linear-gradient(to right, #F4C02E, #A6781F)",
      borderRadius: "5px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "30px",
    },
    card: {
      background: "#fff",
      padding: "30px",
      borderRadius: "12px",
      textAlign: "center",
      transition: "0.3s",
      border: "1px solid #eee",
      boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    },
    icon: {
      fontSize: "3rem",
      marginBottom: "20px",
      background: "linear-gradient(to bottom, #F4C02E, #A6781F)",
      WebkitBackgroundClip: "text",
      color: "#A6781F",
    },
    heading: {
      color: "#000",
      fontSize: "1.4rem",
      marginBottom: "10px",
      fontWeight: "600",
    },
    text: {
      color: "#555",
      fontSize: "0.95rem",
      lineHeight: "1.6",
    },
  };

  // Hover effects
  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-10px)";
    e.currentTarget.style.boxShadow = "0 12px 30px rgba(244,192,46,0.25)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.06)";
  };

  return (
    <section id="services" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.titleContainer}>
          <h2 style={styles.title}>Our Services</h2>
          <div style={styles.underline}></div>
        </div>

        <div style={styles.grid}>
          {services.map((s, i) => (
            <div
              key={i}
              style={styles.card}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div style={styles.icon}>{s.icon}</div>
              <h3 style={styles.heading}>{s.title}</h3>
              <p style={styles.text}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          @media (max-width: 768px) {
            h2 {
              font-size: 2rem !important;
            }
          }

          @media (max-width: 480px) {
            h2 {
              font-size: 1.7rem !important;
            }
          }
        `}
      </style>
    </section>
  );
};

export default Services;

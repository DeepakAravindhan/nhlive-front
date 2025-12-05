import { useState, useEffect } from "react";
import { FaCheckCircle, FaMapMarkerAlt, FaPhone, FaEnvelope, FaExclamationCircle } from "react-icons/fa";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [success, setSuccess] = useState(false);
  // Place this near the top of the ContactForm function
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  // Use a simpler approach for responsiveness thresholds
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const isTabletOrSmaller = screenWidth <= 992; // 992px threshold for main layout change
  const isMobile = screenWidth <= 768; // 768px threshold for font size changes

  // 🔥 Proper responsive listener
  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    setSuccess(false);

    try {
      const response = await fetch("http://localhost:8000/api/contact-submit/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      } else {
        const data = await response.json();
        setError(data.message || "Something went wrong on the server.");
      }
    } catch (err) {
      setError("Failed to connect to the server. Please try again.");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setSuccess(false);
        setError(false);
      }, 5000);
    }
  };

  // BRAND COLORS
  const gold = "#F4C02E";
  const darkGold = "#A6781F";

  const styles = {
    section: {
      background: "#000",
      color: "#fff",
      padding: "100px 0",
      position: "relative",
      overflow: "hidden",
    },
    container: {
      width: "90%",
      maxWidth: "1200px",
      margin: "0 auto",
      // Responsive layout change
      display: isTabletOrSmaller ? "flex" : "grid",
      flexDirection: isTabletOrSmaller ? "column" : "row",
      gridTemplateColumns: isTabletOrSmaller ? "1fr" : "1fr 1fr",
      gap: isTabletOrSmaller ? "50px" : "60px",
      position: "relative",
      zIndex: 2,
    },
    title: {
      textAlign: "center",
      // Apply responsive font size directly
      fontSize: isMobile ? "1.7rem" : (screenWidth <= 768 ? "2rem" : "2.6rem"),
      marginBottom: "50px",
      background: `linear-gradient(to right, ${gold}, ${darkGold})`,
      WebkitBackgroundClip: "text",
      color: "transparent",
      fontWeight: 700,
    },
    leftPanel: {
      background: "rgba(255,255,255,0.06)",
      padding: "40px",
      borderRadius: "14px",
      backdropFilter: "blur(10px)",
      boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
      border: "1px solid rgba(255,255,255,0.12)",
    },
    header: {
      textAlign: "center",
      marginBottom: "30px",
    },
    heading: {
      fontSize: "1.8rem",
      marginBottom: "10px",
      background: `linear-gradient(to right, ${gold}, ${darkGold})`,
      WebkitBackgroundClip: "text",
      color: "transparent",
      fontWeight: 700,
    },
    subheading: {
      fontSize: "1rem",
      color: "#ddd",
    },
    formGroup: {
      marginBottom: "20px",
    },
    input: {
      width: "100%",
      padding: "14px 16px",
      background: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.25)",
      borderRadius: "8px",
      color: "#fff",
      // Apply responsive font size directly
      fontSize: isMobile ? "0.95rem" : "1rem", 
      outline: "none",
      transition: "0.3s",
    },
    select: {
      width: "100%",
      padding: "14px 16px",
      background: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.25)",
      borderRadius: "8px",
      color: "#fff",
      // Apply responsive font size directly
      fontSize: isMobile ? "0.95rem" : "1rem",
      outline: "none",
      cursor: "pointer",
      WebkitAppearance: "none",
    },
    textarea: {
      width: "100%",
      padding: "14px 16px",
      minHeight: "130px",
      background: "rgba(255,255,255,0.1)",
      borderRadius: "8px",
      border: "1px solid rgba(255,255,255,0.25)",
      color: "#fff",
      // Apply responsive font size directly
      fontSize: isMobile ? "0.95rem" : "1rem",
      resize: "vertical",
    },
    button: {
      width: "100%",
      padding: "14px",
      borderRadius: "8px",
      border: "none",
      background: `linear-gradient(to right, ${gold}, ${darkGold})`,
      color: "#000",
      fontSize: "1rem",
      fontWeight: 700,
      cursor: loading ? 'not-allowed' : 'pointer',
      transition: "0.3s",
      opacity: loading ? 0.7 : 1,
    },
    success: {
      background: "#eaf7ee",
      color: "#28a745",
      padding: "14px",
      marginTop: "15px",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontSize: "0.95rem",
    },
    error: {
      background: "#f8d7da",
      color: "#721c24",
      padding: "14px",
      marginTop: "15px",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      fontSize: "0.95rem",
    },
    rightPanel: {
      display: "flex",
      flexDirection: "column",
      gap: "25px",
    },
    infoTitle: {
      fontSize: "2rem",
      background: `linear-gradient(to right, ${gold}, ${darkGold})`,
      WebkitBackgroundClip: "text",
      color: "transparent",
      fontWeight: 700,
      marginBottom: "10px",
    },
    infoText: {
      color: "#ccc",
      fontSize: "1.1rem",
      lineHeight: 1.6,
    },
    contactItem: {
      background: "rgba(255,255,255,0.08)",
      padding: "20px",
      borderRadius: "10px",
      display: "flex",
      gap: "15px",
      alignItems: "center",
      transition: "0.3s",
    },
    contactIcon: {
      background: "rgba(255,193,7,0.15)",
      color: gold,
      width: isMobile ? "45px" : "50px", // Responsive icon size
      height: isMobile ? "45px" : "50px", // Responsive icon size
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.5rem",
    },
  };

  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.title}>Let’s Connect</h2>

      {/* The main container now uses responsive styles defined in the styles object */}
      <div style={styles.container}>
        
        {/* LEFT PANEL */}
        <div style={styles.leftPanel}>
          <div style={styles.header}>
            <h3 style={styles.heading}>Request a Quote</h3>
            <p style={styles.subheading}>
              We'd love to hear about your upcoming project.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <input 
                type="text" 
                placeholder="Your Name" 
                style={styles.input} 
                name="name"
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>
            <div style={styles.formGroup}>
              <input 
                type="email" 
                placeholder="Your Email" 
                style={styles.input} 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>
            <div style={styles.formGroup}>
              <input 
                type="tel" 
                placeholder="Phone Number" 
                style={styles.input} 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div style={styles.formGroup}>
              <select 
                style={styles.select} 
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service *</option>
                <option>Planning</option>
                <option>Interior</option>
                <option>Construction</option>
                <option>Architectural Design</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <textarea 
                placeholder="Tell us about your project" 
                style={styles.textarea} 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required 
              />
            </div>

            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {success && (
              <div style={styles.success}>
                <FaCheckCircle /> Message sent successfully!
              </div>
            )}
            {error && (
              <div style={styles.error}>
                <FaExclamationCircle /> {error}
              </div>
            )}
          </form>
        </div>

        {/* RIGHT PANEL */}
        <div style={styles.rightPanel}>
          <div>
            <h3 style={styles.infoTitle}>Contact Information</h3>
            <p style={styles.infoText}>
              Reach out anytime — we’re always open for new projects,
              partnerships, and creative ideas.
            </p>
          </div>

          {/* Note: I'm not changing the inner text/layout of contactItem, but the icon size is responsive */}
          <div style={styles.contactItem}>
            <div style={styles.contactIcon}><FaMapMarkerAlt /></div>
            <div>
              <h4>Address</h4>
              <p>Flat No:24/32, NH LIVE SPACE,  
              Kamaraj Nagar, Vyasarpadi, Chennai - 600039</p>
            </div>
          </div>

          <div style={styles.contactItem}>
            <div style={styles.contactIcon}><FaPhone /></div>
            <div>
              <h4>Phone</h4>
              <p>+91 90039 39868</p>
            </div>
          </div>

          <div style={styles.contactItem}>
            <div style={styles.contactIcon}><FaEnvelope /></div>
            <div>
              <h4>Email</h4>
              <p>info@NHLivespace.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
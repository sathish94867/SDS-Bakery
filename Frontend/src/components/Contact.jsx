import React from "react";
import logopic from "../images/logo.png";

const ContactUs = () => {
  return (
    <div style={styles.contactContainer}>
      <h1 style={styles.title}>Contact Us</h1>
      <p style={styles.description}>
        We'd love to hear from you! Reach out to us for any queries or orders.
      </p>

      {/* Contact Details & Form in One Container */}
      <div style={styles.rowContainer}>
        {/* Left Side - Contact Info */}
        <div style={styles.leftSide}>
          {/* Logo & Bakery Name */}
          <div style={styles.logo}>
  <img src={logopic} alt="Bakery Logo"className="m-2" style={styles.logoImg} />
  <span style={styles.titleTexta}>SDS Bakery</span>  
<br />  

</div>


<h2 style={styles.subheading}>Get in Touch</h2>
          <div style={styles.contactDetails}>
            <p>
              <i className="fas fa-map-marker-alt"></i> No.158-A, Vysial Street, <br />
              Coimbatore - 641001
            </p>
            <p>
              <i className="fas fa-phone"></i> 
              <a href="tel:18001204777" style={styles.link}>1800 120 4777</a>
            </p>
            <p>
              <i className="fas fa-envelope"></i> 
              <a href="mailto:info@sdsbakery.com" style={styles.link}>info@sdsbakery.com</a>
            </p>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <form style={styles.rightSide}>
          <h2 style={styles.subheading}>Send a Message</h2>
          <input type="text" placeholder="Your Name" style={styles.inputFull} required />
          <input type="email" placeholder="Your Email" style={styles.inputFull} required />
          <textarea placeholder="Your Message" rows="6" style={styles.textarea} required></textarea>
          <button type="submit" style={styles.button}>Send Message</button>
        </form>
      </div>

      {/* Google Map */}
      <div style={styles.mapContainer}>
        <iframe
          title="SDS Bakery Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.216586120748!2d76.96391437473895!3d11.00355668915573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8572df42a8b81%3A0x2a1f69a39bf80d62!2s158-A%2C%20Vysial%20Street%2C%20Coimbatore%20-%20641001!5e0!3m2!1sen!2sin!4v1700000000000"
          width="100%"
          height="400"
          style={{ border: 0, borderRadius: "10px" }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

const styles = {
  contactContainer: {
    fontFamily: "Arial, sans-serif",
    padding: "30px 20px",
    maxWidth: "1000px",
    margin: "auto",
    textAlign: "center",
  },
  title: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "brown",
    marginBottom: "10px",
  },
  description: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "30px",
  },
  rowContainer: {
    display: "flex",
    flexDirection: "row",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 2px 15px rgba(0, 0, 0, 0.1)",
    flexWrap: "wrap",
  },
  leftSide: {
    flex: "1",
    background: "#641430", // dark brown
    color: "#fff",
    padding: "40px 20px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minWidth: "280px",
  },

  logoImg: {
    height: "75px",
    width: "auto",
    marginTop:"-100px"
  },


  contactDetails: {
    textAlign: "center",
  },
  rightSide: {
    flex: "1",
    background: "#f4e5c0", // light background
    padding: "30px 20px",
    textAlign: "left",
    minWidth: "280px",
  },
  subheading: {
    fontSize: "22px",
    fontWeight: "600",
    marginTop:"10px",
    marginBottom: "20px",
    color: "inherit",

  },
  inputFull: {
    width: "100%",
    padding: "12px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    marginBottom: "15px",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    resize: "vertical",
    marginBottom: "15px",
  },
  button: {
    backgroundColor: "#641430",
    color: "white",
    padding: "12px",
    fontSize: "16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%",
  },
  link: {
    color: "#ffccbc",
    textDecoration: "none",
  },
  mapContainer: {
    width: "100%",
    marginTop: "40px",
    borderRadius: "10px",
    overflow: "hidden",
  },
  // Responsive Title Styling
  logo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center", // Ensures proper centering
    gap: "10px", // Space between logo and text
  },
  // logoImg: {
  //   height: "80px",
  //   width: "auto",
  // },
//   titleTexta: {
//     fontFamily: "Pacifico, cursive",
//     fontSize: "30px",
//     fontWeight: "bold",
//     color: "#c16c0c",
//     textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
//     position:"relative",
//     top:"-20px"
    
//   },
//   titleTextaa: {
    
//     fontFamily: "Pacifico, cursive",
//     fontSize: "20px",
  
//     fontWeight: "bold",
//     color: "#ff5722",
//     textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
//     position:"relative",
//     top:"20px",
// marginLeft:"-150px"
    
//   }

titleTexta: {
  fontFamily: "Pacifico, cursive",
  fontSize: "30px",
  fontWeight: "bold",
  color: "#c16c0c",
  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
  position: "relative",
  top: "-20px",
},
titleTextaa: {
  fontFamily: "Pacifico, cursive",
  fontSize: "20px",
  fontWeight: "bold",
  color: "#ff5722",
  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
  position: "relative",
  top: "20px",
  marginLeft: "-150px",
},
};

export default ContactUs;


import React from "react";
import cooked from "../images/cookedphoto.jpg"

const AboutUs = () => {
  return (
    <div style={styles.aboutContainer}>
      {/* Image Section */}
      <div style={styles.imageContainer}>
        <img src={cooked} alt="Freshly Baked Goods" style={styles.cookedPhoto} />
      </div>
      
      {/* Title */}
      <h1 style={{ fontFamily: "'Great Vibes', cursive", ...styles.aboutTitle }}>Welcome to SDS Bakery</h1>

      
      {/* Introduction */}
      <p style={styles.aboutText}>
        At <strong>SDS Bakery</strong>, we believe that every bite should be a delightful experience. 
        Since our establishment, we have been dedicated to crafting the most delicious and freshest baked goods, 
        made with love and the finest ingredients. Whether you're craving a slice of cake, freshly baked cookies, or 
        traditional sweets, we have something special for every occasion.
      </p>

      {/* Our Story */}
      <h1 style={{ fontFamily: "'Great Vibes', cursive", ...styles.aboutSubtitle }}>Our Story</h1>

      <p style={styles.aboutText}>
        Founded with a passion for baking, <strong>SDS Bakery</strong> started as a small family-owned shop, 
        bringing homemade flavors to our community. Over the years, our commitment to quality and customer satisfaction 
        has allowed us to grow into a beloved bakery known for its rich flavors and artisanal craftsmanship.
      </p>

      {/* Why Choose Us */}
      <h1 style={{ fontFamily: "'Great Vibes', cursive", ...styles.aboutSubtitle }}>
  Why Choose SDS Bakery?
</h1>

      <ul style={styles.aboutList}>
        <li style={styles.listItem}>✨ <strong>Freshly Baked Every Day:</strong> Our products are baked fresh to ensure top-notch quality.</li>
        <li style={styles.listItem}>🍰 <strong>Wide Variety:</strong> From soft pastries to crunchy cookies, we have a treat for every craving.</li>
        <li style={styles.listItem}>🌱 <strong>Premium Ingredients:</strong> We use only the finest ingredients, free from artificial preservatives.</li>
        <li style={styles.listItem}>🎂 <strong>Custom Cakes:</strong> Celebrate your special moments with beautifully crafted cakes made to order.</li>
        <li style={styles.listItem}>🚚 <strong>Fast & Reliable Delivery:</strong> Get your favorite treats delivered fresh to your doorstep.</li>
      </ul>

      {/* Our Specialties */}
      <h1 style={{ fontFamily: "'Great Vibes', cursive", ...styles.aboutSubtitle }}>
  Our Specialties
</h1>

      <p style={styles.aboutText}>
        Our menu is carefully curated to satisfy every taste bud. Some of our best-selling items include:
      </p>
      <ul style={styles.aboutList}>
        <li style={styles.listItem}>🎂 Decadent Chocolate Cakes</li>
        <li style={styles.listItem}>🍪 Handmade Butter Cookies</li>
        <li style={styles.listItem}>🥖 Freshly Baked Breads</li>
        <li style={styles.listItem}>🍩 Soft & Fluffy Donuts</li>
        <li style={styles.listItem}>🍫 Rich Brownies & Pastries</li>
      </ul>

      {/* Customer Satisfaction */}
      <h1 style={{ fontFamily: "'Great Vibes', cursive", ...styles.aboutSubtitle }}> Our Commitment</h1>

      <p style={styles.aboutText}>
        At <strong>SDS Bakery</strong>, customer satisfaction is our priority. We aim to bring smiles with every bite, 
        ensuring that each product is made with precision and care. Our team of expert bakers and pastry chefs work 
        tirelessly to bring you the best flavors and textures, all while maintaining traditional baking techniques.
      </p>

      {/* Visit Us */}
      <h1 style={{ fontFamily: "'Great Vibes', cursive", ...styles.aboutSubtitle }}>
  Visit Us
</h1>

      <p style={styles.aboutText}>
        Whether you're stopping by for a quick snack or placing a custom order for your next celebration, we welcome you 
        to experience the warmth and deliciousness of <strong>SDS Bakery</strong>. Come visit us and taste the magic!
      </p>
    </div>
  );
};

/* Inline Styles */
const styles = {
  aboutContainer: {
    textAlign: "center",
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#fff8e1", /* Light creamy background */
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
  },
  imageContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  
    cookedPhoto: {
      width: "80%", /* Reduce image width to 80% of the container */
      maxWidth: "500px", /* Ensure it doesn't get too large on big screens */
      maxHeight: "300px", /* Limit height to prevent oversized images */
      borderRadius: "15px",
      objectFit: "cover", /* Ensures the image scales properly */
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    },

  
  aboutTitle: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "brown",
    marginBottom: "15px",
  },
  aboutSubtitle: {
    fontSize: "24px",
    fontWeight: "bold",
    color: " #ff5722",
    marginTop: "20px",
  },
  aboutText: {
    fontSize: "16px",
    color: "#555",
    lineHeight: "1.6",
    marginBottom: "15px",
  },
  aboutList: {
    listStyle: "none",
    padding: "0",
  },
  listItem: {
    fontSize: "16px",
    color: "#333",
    background: "#ffe0b2",
    padding: "10px",
    margin: "5px 0",
    borderRadius: "8px",
    textAlign: "left",
  },
};

export default AboutUs;  
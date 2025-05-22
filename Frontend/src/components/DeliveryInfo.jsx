import React from "react";
const DeliveryInfo = () => {
  return (
    <div style={styles.container}>
      {/* Delivery Image */}
     

      <h1 style={styles.title}>Delivery Information</h1>
      <img src="/images/scooty.jpg" 
      alt="Delivery Service"
       style={styles.image} />



      <section style={styles.section}>
        <h2 style={styles.subTitle}>Delivery Information</h2>
        <p style={styles.text}>
          SDS Bakery takes ultimate care in delivering you with the best. The products you order 
          are freshly made and dispatched to present you with the most delicious sweets and savories.
        </p>
        <p style={styles.text}>
          Orders placed before <strong>12 PM</strong> are dispatched the same day, while others 
          will be shipped the next day based on the queue. Shipping charges are based on your location.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.subTitle}>Cancellation & Refund Policy</h2>
        <p style={styles.text}>
          The terms hereof shall constitute SDS Bakery’s cancellation and refund policy in relation to 
          the products displayed.
        </p>
        <p style={styles.text}>
          Please note that there may be certain orders that we are unable to accept and must cancel. 
          We reserve the right, at our sole discretion, to refuse or cancel any order for any reason 
          without any claims or liability.
        </p>
        <p style={styles.text}>
          Some situations that may result in cancellation include technical problems, delivery location 
          errors, or fraud-related issues. We will contact you if your order is canceled or if additional 
          information is needed to process your request.
        </p>
      </section>
    </div>
  );
};

/* Styles */
const styles = {
  container: {
    maxWidth: "800px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    color: "#333",
  },
  image: {
    width: "100%",
    maxWidth: "600px",
    height: "auto",
    borderRadius: "10px",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
    marginBottom: "20px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "brown",
    marginBottom: "20px",
  },
  section: {
    background: "#f9f9f9",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "8px",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
  },
  subTitle: {
    fontSize: "24px",
    fontWeight: "bold",
    color: " #ff5722",
    marginBottom: "10px",
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "#555",
  },
};

export default DeliveryInfo;

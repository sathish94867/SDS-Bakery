import React, { useState, useEffect } from "react";

import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { removeFromCart, clearCart, increaseQty, decreaseQty } from '../slices/cartSlice';

const CartPage = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // const handleProceedToPayment = () => {
  //   navigate("/buynow"); // Navigate to your BuyNow or Checkout page
  // };
const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (orderPlaced) {
      const timer = setTimeout(() => {
        navigate("/");
      }, 3000); // Redirect after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [orderPlaced, navigate]);

  const placeOrder = () => {
    setOrderPlaced(true);
  };
  const styles = {
    container: {
      maxWidth: "700px",
      margin: "40px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "12px",
      boxShadow: "0 0 12px rgba(0,0,0,0.1)",
      backgroundColor: "#fff",
    },
    heading: {
      textAlign: "center",
      marginBottom: "30px",
      color: "#333",
    },
    content: {
      display: "flex",
      gap: "20px",
      alignItems: "flex-start",
    },
    image: {
      width: "250px",
      height: "250px",
      objectFit: "cover",
      borderRadius: "10px",
      border: "1px solid #ccc",
    },
    details: {
      flex: 1,
    },
    button: {
      marginTop: "20px",
      padding: "10px 20px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
    popupOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    },
    popupBox: {
      backgroundColor: "#fff",
      padding: "30px",
      borderRadius: "12px",
      boxShadow: "0 0 15px rgba(0,0,0,0.2)",
      textAlign: "center",
      animation: "fadeInZoom 0.5s ease-in-out",
    },
    tickCircle: {
      width: "60px",
      height: "60px",
      backgroundColor: "#28a745",
      color: "#fff",
      borderRadius: "50%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "32px",
      margin: "0 auto 10px auto",
      boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    },
    popupText: {
      fontSize: "20px",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    subText: {
      color: "#666",
      fontSize: "14px",
    },

    // Add animation manually via style tag
  };

  return (
    <Container className="mt-5">
      <h2 className="mb-4">🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty 🍪</p>
      ) : (
        <>
          {cart.map((item) => (
            <Card key={item.id} className="mb-3 p-3 shadow-sm">
              <Row className="align-items-center">
                <Col md={2}>
                  <img
                    src={`http://localhost:8080/${item.imagePath}`}
                    alt={item.name}
                    style={{ width: "100%", height: "100px", objectFit: "cover" }}
                  />
                </Col>
                <Col md={4}>
                  <h5>{item.name}</h5>
                  <p>${item.price.toFixed(2)}</p>
                </Col>
                <Col md={3} className="d-flex align-items-center">
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => dispatch(decreaseQty(item.id))}
                  >
                    −
                  </Button>
                  <span className="mx-2">{item.qty}</span>
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => dispatch(increaseQty(item.id))}
                  >
                    ＋
                  </Button>
                </Col>
                <Col md={2} className="text-end">
                  <strong>${(item.price * item.qty).toFixed(2)}</strong>
                </Col>
                <Col md={1} className="text-end">
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    🗑
                  </Button>
                </Col>
              </Row>
            </Card>
          ))}

          <h4 className="text-end mt-4">Total: ${total.toFixed(2)}</h4>

          <div className="text-end mt-3">
            <Button variant="warning" className="me-2" onClick={() => dispatch(clearCart())}>
              Clear Cart
            </Button>
            <Button variant="success" onClick={placeOrder}>
              Proceed to Payment
            </Button>
            {orderPlaced && (
        <div style={styles.popupOverlay}>
          <div style={styles.popupBox}>
            <div style={styles.tickCircle}>✓</div>
            <h4 style={styles.popupText}>Order Placed Successfully!</h4>
            <p style={styles.subText}>Redirecting to homepage...</p>
          </div>
        </div>
        )}
          </div>
           {/* Inline animation style */}
      <style>
        {`
          @keyframes fadeInZoom {
            0% {
              opacity: 0;
              transform: scale(0.6);
            }
            100% {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>
        </>
      )}
      
    </Container>
    
  );
};

export default CartPage;

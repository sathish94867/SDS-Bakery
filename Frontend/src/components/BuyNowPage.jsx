import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col, Table, Button, Form, Modal, Image } from "react-bootstrap";

const BuyNowPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [formData, setFormData] = useState({ name: "", address: "", phone: "" });
  const [showPopup, setShowPopup] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // Check for buyNowItem in localStorage
    const buyNowItem = JSON.parse(localStorage.getItem("buyNowItem"));
    const cartState = location.state?.cartItems || [];

    if (buyNowItem) {
      setCartItems([buyNowItem]); // Set as single-item array
    } else {
      setCartItems(cartState);
    }
  }, [location.state]);

  useEffect(() => {
    const calcTotal = cartItems.reduce((acc, item) => {
      const qty = item.quantity || item.qty || 1;
      const price = item.price || item.product?.price || 0;
      return acc + qty * price;
    }, 0);
    setTotal(calcTotal);
  }, [cartItems]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const email = user?.email;

    if (!email) {
      alert("Please log in first.");
      return;
    }

    const items = cartItems.map((item) => ({
      productId: item.productId || item.id || item.product?.id,
      name: item.name || item.product?.name,
      qty: item.quantity || item.qty || 1,
      price: item.price || item.product?.price,
      imagePath: item.imagePath || item.product?.imagePath,
    }));

    const orderPayload = {
      email,
      total,
      items,
    };

    axios
      .post("http://localhost:8080/api/orders/place", orderPayload)
      .then(() => {
        setShowPopup(true);
        if (!localStorage.getItem("buyNowItem")) {
          clearCartAfterOrder(); // Only clear cart if it’s a cart order
        } else {
          localStorage.removeItem("buyNowItem"); // Clear the single product
        }
      })
      .catch((err) => {
        console.error("Order failed:", err);
        alert("Order failed, please try again.");
      });
  };

  const clearCartAfterOrder = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    try {
      await axios.delete(`http://localhost:8080/api/cart/clear?email=${user.email}`);
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  };

  const handleClose = () => {
    setShowPopup(false);
    navigate("/"); // Redirect to the homepage after closing the popup
  };

  return (
    <Container className="my-4">
      <Row>
        <Col md={8}>
          <h4 className="mb-3">🧾 Order Summary</h4>
          <Table bordered hover responsive className="mb-4 align-middle">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Price (₹)</th>
                <th>Subtotal (₹)</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item, index) => {
                const name = item.name || item.product?.name || "N/A";
                const price = item.price || item.product?.price || 0;
                const qty = item.quantity || item.qty || 1;
                const imagePath = item.imagePath || item.product?.imagePath;
                const subtotal = price * qty;

                return (
                  <tr key={index}>
                    <td>
                      <Image
                        src={`http://localhost:8080/uploads/${imagePath}`}
                        width={70}
                        height={70}
                        rounded
                      />
                    </td>
                    <td>{name}</td>
                    <td>{qty}</td>
                    <td>{price}</td>
                    <td>{subtotal}</td>
                  </tr>
                );
              })}
              <tr>
                <td colSpan="4" className="text-end fw-bold">
                  Total:
                </td>
                <td className="fw-bold">₹{total}</td>
              </tr>
            </tbody>
          </Table>
        </Col>

        <Col md={4}>
          <h4>📦 Shipping Details</h4>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                value={formData.name}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                name="address"
                value={formData.address}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Button variant="success" onClick={handlePlaceOrder}>
              Place Order
            </Button>
          </Form>
        </Col>
      </Row>

      <Modal show={showPopup} onHide={handleClose} className="order-modal">
        <Modal.Header closeButton>
          <Modal.Title>
            <div
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                backgroundColor: '#28a745',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '25px',
                color: 'white',
                marginRight: '10px',
                position: 'relative',
                animation: 'pulse 3s ease-out 1, glow 1.5s infinite',
              }}
            >
              <span
                style={{
                  animation: 'tickAnimation 3s ease-in-out 1',
                  textShadow: '0 0 15px rgba(0, 255, 0, 0.6)',
                }}
              >
                ✔️
              </span>
            </div>
            Order Placed Successfully!
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>Your order has been placed. Thank you for shopping with us.</Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={handleClose}
            style={{
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              fontSize: '16px',
              fontWeight: 'bold',
              borderRadius: '5px',
              transition: 'background-color 0.3s ease',
              boxShadow: '0 4px 10px rgba(0, 123, 255, 0.2)',
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <style>
        {`
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.8; }
            100% { transform: scale(1); opacity: 1; }
          }

          @keyframes glow {
            0% { box-shadow: 0 0 5px rgba(40, 167, 69, 0.5); }
            50% { box-shadow: 0 0 20px rgba(40, 167, 69, 1); }
            100% { box-shadow: 0 0 5px rgba(40, 167, 69, 0.5); }
          }

          @keyframes tickAnimation {
            0% { transform: scale(0); opacity: 0; }
            40% { transform: scale(1.2); opacity: 0.6; }
            70% { transform: scale(0.9); opacity: 0.9; }
            100% { transform: scale(1); opacity: 1; }
          }

          .order-modal .modal-content {
            border-radius: 15px;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(240, 248, 255, 0.8));
          }

          .order-modal .modal-body {
            font-size: 18px;
            color: #555;
          }

          .order-modal .modal-footer {
            display: flex;
            justify-content: center;
          }

          .order-modal .modal-footer button {
            padding: 12px 25px;
            border-radius: 8px;
            font-size: 16px;
            transition: all 0.3s ease;
          }

          .order-modal .modal-footer button:hover {
            transform: scale(1.05);
            box-shadow: 0 4px 20px rgba(0, 123, 255, 0.2);
          }
        `}
      </style>
    </Container>
  );
};

export default BuyNowPage;

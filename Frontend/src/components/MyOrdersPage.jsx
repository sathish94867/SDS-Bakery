import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Table, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // Updated import for React Router v6

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]); // Ensure it's an array initially
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // Replaced useHistory with useNavigate

  useEffect(() => {
    // Fetch the user's orders when the component mounts
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      setError("Please login to view your orders.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/api/orders/user/${user.email}`
      );
      if (Array.isArray(response.data)) {
        setOrders(response.data); // Make sure the response is an array
      } else {
        setError("Invalid response data.");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setError("Failed to load your orders.");
    }
    setLoading(false);
  };

  // Check if there are no orders
  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  const handleViewDetails = (orderId, productId) => {
    // Navigate to the product details page
    navigate(`/order-details/${orderId}/${productId}`); // Updated to use navigate
  };

  return (
    <Container className="my-4">
      <h2>Your Orders</h2>
      {orders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Product Image</th>
              <th>Product Name</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) =>
              order.items.map((item) => (
                <tr key={item.productId}>
                  <td>{order.id}</td>
                  <td>
                    <img
                      src={`http://localhost:8080/uploads/${item.imagePath}`}
                      alt={item.name}
                      style={{ width: "50px", height: "50px", objectFit: "cover" }}
                    />
                  </td>
                  <td>{item.name}</td>
                  <td>{item.qty}</td>
                  <td>₹{item.qty * item.price}</td>
                  <td>{order.status}</td>
                  <td>
                    <Button
                      variant="primary"
                      onClick={() => handleViewDetails(order.id, item.productId)}
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default MyOrdersPage;

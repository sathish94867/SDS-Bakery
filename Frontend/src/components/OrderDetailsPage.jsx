import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Spinner, Alert } from "react-bootstrap";

const OrderDetailsPage = () => {
  const { orderId, productId } = useParams();
  const [orderItem, setOrderItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrderItem = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/orders/${orderId}/${productId}`
        );

        if (!response.ok) {
          throw new Error("Failed to load order details");
        }

        const data = await response.json();
        setOrderItem(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchOrderItem();
  }, [orderId, productId]);

  if (loading) return <div className="text-center mt-5"><Spinner animation="border" /></div>;
  if (error) return <Alert variant="danger" className="text-center mt-5">{error}</Alert>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Order Item Details</h2>
      <Card className="p-4 shadow-sm">
        <div className="row">
          <div className="col-md-4 text-center">
            <img
              src={`http://localhost:8080/uploads/${orderItem.imagePath}`}
              alt={orderItem.name}
              className="img-fluid rounded"
              style={{ maxHeight: "250px" }}
            />
          </div>
          <div className="col-md-8">
            <h4>{orderItem.name}</h4>
            <p><strong>Price:</strong> ₹{orderItem.price}</p>
            <p><strong>Quantity:</strong> {orderItem.qty}</p>
            <p><strong>Total:</strong> ₹{orderItem.price * orderItem.qty}</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default OrderDetailsPage;

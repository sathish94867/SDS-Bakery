import { Toast } from "react-bootstrap";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, Form, Container, Row, Col, Card } from "react-bootstrap";
import { saveAs } from "file-saver";

const AdminOrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [statusUpdates, setStatusUpdates] = useState({});
  const [toastMsg, setToastMsg] = useState(null);

  const [stats, setStats] = useState({
    totalOrders: 0,
    completedOrders: 0,
    pendingOrders: 0,
    revenue: 0,
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/orders/admin-all");
      setOrders(response.data);

      // Initialize statusUpdates map with current statuses
      const statusMap = {};
      response.data.forEach(order => {
        statusMap[order.id] = order.status;
      });
      setStatusUpdates(statusMap);

      calculateStats(response.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  const calculateStats = (orders) => {
    let total = orders.length;
    let completed = orders.filter((o) => o.status === "Completed").length;
    let pending = orders.filter((o) => o.status !== "Completed").length;
    let revenue = orders.reduce((sum, o) => sum + o.total, 0);

    setStats({
      totalOrders: total,
      completedOrders: completed,
      pendingOrders: pending,
      revenue: revenue,
    });
  };

  const handleStatusChange = (orderId, newStatus) => {
    setStatusUpdates((prev) => ({ ...prev, [orderId]: newStatus }));
  };

  const handleStatusUpdate = async (orderId) => {
    try {
      const newStatus = statusUpdates[orderId];
      await axios.put(`http://localhost:8080/api/orders/${orderId}/update-status?status=${newStatus}`);
      
      // Set the success message for the toast notification
      setToastMsg("✅ Order status updated successfully!");
      
      // Refresh the orders after status update
      fetchOrders();
    } catch (error) {
      console.error("Error updating status:", error);
      setToastMsg("❌ Failed to update order status.");
    }
  };
  
  

  const handleDelete = async (orderId) => {
    try {
      await axios.delete(`http://localhost:8080/api/orders/${orderId}`);
      fetchOrders();
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  const generateReport = () => {
    const csvHeader = "OrderID,Email,Status,Total\n";
    const csvRows = orders.map(o => `${o.id},${o.email},${o.status},${o.total}`).join("\n");
    const blob = new Blob([csvHeader + csvRows], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "OrderReport.csv");
  };
  return (
    <Container className="mt-4">
      <h2 className="mb-3">Admin Order Dashboard</h2>
  
      {/* Success Toast */}
      {toastMsg && (
        <Toast
          onClose={() => setToastMsg(null)}
          show={true}
          delay={3000}
          autohide
          style={{
            position: "fixed",
            top: 20,
            right: 20,
            zIndex: 9999,
          }}
        >
          <Toast.Body>{toastMsg}</Toast.Body>
        </Toast>
      )}
  
      {/* The rest of your Admin Panel UI */}
      <Row className="mb-4">
        <Col md={3}><Card className="p-3 bg-light shadow"><h5>Total Orders</h5><p>{stats.totalOrders}</p></Card></Col>
        <Col md={3}><Card className="p-3 bg-light shadow"><h5>Completed</h5><p>{stats.completedOrders}</p></Card></Col>
        <Col md={3}><Card className="p-3 bg-light shadow"><h5>Pending</h5><p>{stats.pendingOrders}</p></Card></Col>
        <Col md={3}><Card className="p-3 bg-light shadow"><h5>Revenue</h5><p>₹{stats.revenue}</p></Card></Col>
      </Row>
  
      <div className="d-flex justify-content-between mb-2">
        <h4>User Orders</h4>
        <Button onClick={generateReport}>Download Report</Button>
      </div>
  
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Email</th>
            <th>Status</th>
            <th>Total</th>
            <th>Update Status</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.email}</td>
              <td>{order.status}</td>
              <td>₹{order.total}</td>
              <td>
                <Form.Select
                  value={statusUpdates[order.id]}
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  style={{ marginBottom: "5px" }}
                >
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                </Form.Select>
                <Button variant="primary" onClick={() => handleStatusUpdate(order.id)}>
                  Update
                </Button>
              </td>
              <td>
                <Button variant="danger" onClick={() => handleDelete(order.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}1
        </tbody>
      </Table>
    </Container>
  );
  
};

export default AdminOrderPage;

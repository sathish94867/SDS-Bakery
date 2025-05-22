import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Row, Col, Container } from "react-bootstrap";
import { Bar } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";
import {
  FaShoppingCart,
  FaDollarSign,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

Chart.register(...registerables);

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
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
      const orderData = response.data;
      setOrders(orderData);

      const totalOrders = orderData.length;
      const completedOrders = orderData.filter((o) => o.status === "Completed").length;
      const pendingOrders = totalOrders - completedOrders;
      const revenue = orderData.reduce((sum, o) => sum + o.total, 0);

      setStats({
        totalOrders,
        completedOrders,
        pendingOrders,
        revenue,
      });
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
    }
  };

  const cardData = [
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: <FaShoppingCart size={30} className="text-primary" />,
      bg: "linear-gradient(to right, #a1c4fd, #c2e9fb)",
    },
    {
      title: "Completed Orders",
      value: stats.completedOrders,
      icon: <FaCheckCircle size={30} className="text-success" />,
      bg: "linear-gradient(to right, #d4fc79, #96e6a1)",
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: <FaClock size={30} className="text-warning" />,
      bg: "linear-gradient(to right, #fddb92, #fceabb)",
    },
    {
      title: "Total Revenue",
      value: `₹${stats.revenue.toFixed(2)}`,
      icon: <FaDollarSign size={30} className="text-danger" />,
      bg: "linear-gradient(to right, #fbc2eb, #a6c1ee)",
    },
  ];

  const barChartData = {
    labels: ["Total Orders", "Completed Orders", "Pending Orders", "Revenue"],
    datasets: [
      {
        label: "Order Stats",
        data: [
          stats.totalOrders,
          stats.completedOrders,
          stats.pendingOrders,
          stats.revenue,
        ],
        backgroundColor: ["#007bff", "#28a745", "#ffc107", "#dc3545"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: "📊 Order & Revenue Overview",
        font: { size: 20 },
      },
    },
  };

  return (
    <Container className="py-4">
      <h2 className="text-center fw-bold mb-4">🧁 Admin Dashboard</h2>

      {/* Stats Cards */}
      <Row className="mb-4">
        {cardData.map((card, idx) => (
          <Col md={3} key={idx} className="mb-3">
            <Card
              className="text-center shadow"
              style={{
                background: card.bg,
                borderRadius: "16px",
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <Card.Body>
                <div className="mb-2">{card.icon}</div>
                <h6 className="fw-bold">{card.title}</h6>
                <h4 className="fw-bold">{card.value}</h4>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Bar Chart */}
      <Row>
        <Col md={12}>
          <div className="p-4 shadow rounded" style={{ background: "#fff7e6" }}>
            <Bar data={barChartData} options={chartOptions} />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;





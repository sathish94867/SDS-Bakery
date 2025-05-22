import React from "react";
import { Nav } from "react-bootstrap";
import { FaTachometerAlt, FaBoxOpen, FaShoppingBag, FaUsers, FaSignOutAlt } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        height: "100vh",
        position: "fixed",
        top: 0,
        left: 0,
        width: "220px",
      }}
    >
      <h4 className="text-center mb-4">Admin Panel</h4>
      <Nav defaultActiveKey="/admin" className="flex-column">
        <Nav.Link href="/admin" className="text-white mb-2">
          <FaTachometerAlt className="me-2" />
          Dashboard
        </Nav.Link>
        <Nav.Link href="/admin/products" className="text-white mb-2">
          <FaBoxOpen className="me-2" />
          Products
        </Nav.Link>
        <Nav.Link href="/admin/orders" className="text-white mb-2">
          <FaShoppingBag className="me-2" />
          Orders
        </Nav.Link>
        <Nav.Link href="/admin/customers" className="text-white mb-2">
          <FaUsers className="me-2" />
          Customers
        </Nav.Link>
        <Nav.Link href="/logout" className="text-danger mt-4">
          <FaSignOutAlt className="me-2" />
          Logout
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;

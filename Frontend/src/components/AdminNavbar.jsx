
import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

const AdminNavbar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 shadow-sm">
      <Container>
        <Navbar.Brand href="/admin/dashboard">Admin Panel</Navbar.Brand>
        <Navbar.Toggle aria-controls="admin-navbar-nav" />
        <Navbar.Collapse id="admin-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="/admin-dashboard">Dashboard</Nav.Link>
            <Nav.Link href="/addproducts">Products</Nav.Link>
            <Nav.Link href="/orders">Orders</Nav.Link>
            <Nav.Link href="/reports">Reports</Nav.Link>

           </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
export default AdminNavbar;

 
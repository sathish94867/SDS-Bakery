import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Footer.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import logoo from "../images/logo.png";

const Footer = () => {
  return (
    <footer className="footer  text-dark py-4">
      <Container>
        <Row className="gy-4">
          {/* Column 1: Logo */}
          <Col xs={12} md={4} lg={3} className="text-center text-md-start">
            <Image src={logoo} alt="Bakery Logo" roundedCircle className="footer-logo mb-2" />
            <h5 className="fw-bold">SDS Bakery</h5>
          </Col>

          {/* Column 2: Contact Info */}
          <Col xs={12} md={4} lg={3}>
            <h5 className="fw-bold">Contact Us</h5>
            <ul className="list-unstyled">
              <li><i className="fas fa-map-marker-alt me-2"></i>No.158-A, Vysial Street, Coimbatore - 641001.</li>
              <li><i className="fas fa-phone me-2"></i><a href="tel:18001204777">1800 120 4777</a></li>
              {/* <li><i className="fas fa-phone-alt me-2"></i><a href="tel:04224359373">0422 435 9373</a></li> */}
              <li><i className="fab fa-whatsapp me-2"></i><a href="https://wa.me/918220447777" target="_blank" rel="noopener noreferrer">+91 82204 47777</a></li>
              <li><i className="fas fa-envelope me-2"></i><a href="mailto:sdsonlinebakery@gmail.com">sdsonlinebakery@gmail.com</a></li>
            </ul>
          </Col>

          {/* Column 3: Information */}
          <Col xs={12} md={4} lg={3}>
            <h5 className="fw-bold">Information</h5>
            <ul className="list-unstyled">
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/delivery-info">Delivery Info</Link></li>
            
              <li><Link to="/contact-us">Contact Us</Link></li>
            </ul>
          </Col>

          {/* Column 4: Follow Us */}
          <Col xs={12} lg={3} className="text-center text-lg-start">
            <h5 className="fw-bold">Follow Us</h5>
            <div className="d-flex justify-content-center justify-content-lg-start gap-3 mt-2 social-icons">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-youtube"></i></a>
            </div>
          </Col>
        </Row>

        {/* Footer Bottom */}
        <Row className="text-center mt-4">
          <Col>
            <hr />
            <p className="mb-1">© 2025. SDS Bakery. All Rights Reserved.</p>
            <p className="mb-0">Designed and Developed by Appac Mediatech Pvt Ltd.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

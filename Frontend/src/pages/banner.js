import React, { useState } from 'react';
import { Carousel, Button, Container, Row, Col, Image, Card } from 'react-bootstrap';
import { HeartFill } from 'react-bootstrap-icons';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from "../context/CartContext";
import axios from "axios";

import img1 from '../images/5745533.jpg';
import img4 from '../images/freepik__upload__89854.png';
import sweetsImg from '../images/laddu.jpeg';
import savouriesImg from '../images/savouries.jpeg';
import cookiesImg from '../images/cookies.jpeg';
import ChocolateImg from '../images/Chocolate.jpeg';
import downloadImgs from '../images/roll.jpeg';
import downloadImg from '../images/download.jpeg';
import cashew from '../images/friedcashew.jpeg';
import chips from '../images/potatochips.jpeg';
import cookies from '../images/Chicken Chilly.jpeg';
import laddu from '../images/BeetrootHalwa.jpeg';

import 'bootstrap/dist/css/bootstrap.min.css';
import '../Banner.css';

const product = [
  { id: 1, name: 'Fried Cashew', price: '₹ 400.00', image: cashew },
  { id: 2, name: 'Potato Chips', price: '₹ 120.00', image: chips },
  { id: 3, name: 'Chicken Chilly', price: '₹ 100.00', image: cookies },
  { id: 4, name: 'Beetroot Halwa', price: '₹ 150.00', image: laddu },
];

const categories = [
  { title: 'SWEETS', image: sweetsImg, link: '#' },
  { title: 'SAVORY', image: savouriesImg, link: '#' },
  { title: 'COOKIES', image: cookiesImg, link: '#' },
  { title: 'CANDYS', image: ChocolateImg, link: '#' },
];

function Banner() {
  const [error, setError] = useState(null);
  const { updateCartCount } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = async (productId) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please log in to add items to the cart.");
      navigate("/login");
      return;
    }

    try {
      await axios.post(`http://localhost:8080/api/cart/add/${user.email}`, {
        productId,
        quantity: 1,
      });
      alert("Product added to cart.");
      updateCartCount();
      setError(null); // clear any previous error
    } catch (error) {
      console.error("Error adding to cart:", error);
      setError("Failed to add product to the cart.");
    }
  };

  return (
    <>
      <Container fluid className="p-0">
        <Carousel interval={2000} fade>
          <Carousel.Item>
            <img className="d-block w-100 carousel-img" src={img1} alt="First slide" />
            <Carousel.Caption>
              <Button as={Link}
                to={`/search?category=Cakes`}
                variant="primary"
                className="mt-2 px-4 shop-now-btn">SHOP NOW</Button>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img className="d-block w-100 carousel-img" src={img4} alt="Second slide" />
          </Carousel.Item>
        </Carousel>
      </Container>

      <Container className="py-5 text-center">
        <h2 className="fw-bold mb-4 great-vibes">Shop By Categories Of SDS</h2>
        <Row className="g-4 justify-content-center">
          {categories.map((category, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3}>
              <div className="category-card p-3">
                <Image src={category.image} alt={category.title} fluid className="category-img" />
                <h5 className="category-title mt-3 fw-bold">{category.title}</h5>
                <Button
                  as={Link}
                  to={`/search?category=${encodeURIComponent(category.title)}`}
                  variant="primary"
                  className="mt-2 px-4 shop-now-btn"
                >
                  Shop Now
                </Button>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      <Container fluid className="py-5 bg-white">
        <Row className="align-items-center justify-content-center gx-5">
          <Col xs={12} lg={4} className="mb-4 mb-lg-0 text-center">
            <Image
              src={downloadImgs}
              alt="Left fruits"
              fluid
              className="rounded-end border border-2 shadow"
              style={{ maxHeight: '600px', objectFit: 'cover' }}
            />
          </Col>
          <Col xs={12} lg={4} className="text-center">
            <h1 className="hero-heading great-vibes">Embracing The Taste Of SDS Bakery</h1>
            <p className="hero-description montserrat-alt">
              SDS Bakery brings you the authentic taste of South India's Savouries and Sweets.
              Dwell in your snack box filled with mouthwatering eateries baked by the people's favourite SDS Bakery.
            </p>
            <p className="hero-description montserrat-alt">
              Cherish the moments of tasting your favourite savouries, sweets and cookies with your loved ones.
              Love tasting the savours of SDS treats and enjoy the never-ending snacking endeavours.
            </p>
            <Button href="/about-us" className="learn-more-btn mt-3">Learn More</Button>
          </Col>
          <Col xs={6} lg={4} className="text-center">
            <Image
              src={downloadImg}
              alt="Right snacks"
              fluid
              className="rounded-circle border border-2 shadow"
              style={{ maxHeight: '600px', objectFit: 'cover' }}
            />
          </Col>
        </Row>
      </Container>

      <Container className="py-5">
        <h2 className="text-center fw-bold mb-4 great-vibes-font">New Arrival Of SDS Bakery</h2>

        {/* Show error if any */}
        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        <Row className="g-4 justify-content-center">
          {product.map((item) => (
            <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
              <Card className="product-card h-100">
                <div className="position-relative">
                  <Card.Img
                    variant="top"
                    src={item.image}
                    className="product-img"
                    style={{ height: '450px', objectFit: 'cover' }}
                  />
                  <div className="wishlist-icon position-absolute top-0 end-0">
                    <HeartFill color="#ffa500" size={24} />
                  </div>
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="fw-bold">{item.name}</Card.Title>
                  <Card.Text className="text-muted">{item.price}</Card.Text>
                  <Button className="add-cart-btn" onClick={() => handleAddToCart(item.id)}>
                    Add To Cart <i className="bi bi-bag"></i>
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default Banner;

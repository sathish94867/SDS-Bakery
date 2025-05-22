// src/components/HorizontalNavbar.jsx

import React from "react";
import { Container, Row, Col, Image, Dropdown } from "react-bootstrap";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom"; // ADD THIS
import "bootstrap/dist/css/bootstrap.min.css";

const categories = [
  {
    title: "Cakes",
    img: "/images/cake.jpeg",
    items: [
      "Decorate Cream Cake",
      "Cake Decorated Berries Cream",
      "Cherry Cake",
      "Peanut Chocolate Cake",
      "Chocolate Drip Cake Orange",
      "Kiwi Lemon Wrapped Cake",
      "Strawberry Cake",
      "Black Forest",
      "Ice Cream Cake",
    ],
  },
  {
    title: "Savory",
    img: "/images/mixture.jpeg",
    items: [
      
      "Aloo Pakara",
      "Cashew Murukku",
      "Honey Roasted Brownies",
      "Masala Peanuts",
      "Picochudo",
      "Potato Chips",
      "Sakarpala",
      "Red Chips",
      "Pita Chips with Hummus",
    ],
  },
  {
    title: "Cookies",
    img: "/images/cookie.jpeg",
    items: [
      "Anthony Espinosa",
      "Brooke Lark",
      "Cleo Starcuzza",
      "Diana Light",
      "Jodie Morgan",
      "Kiko Camaclang",
      "Taylor Kiser",
      "Tetiana Bykovets",
      "Usmani Biscut",
      "Dark Fantasy",
    ],
  },
  {
    title: "Candy",
    img: "/images/candy.jpeg",
    items: [
      "Covered Dried Fruit",
      "Colorful Candies",
      "Dusted Chocolate",
      "Strawberry Candy",
      "Jelly Gummies",
      "TikTok Candy Salad",
      "Sweet Tooth",
      "Mayceys Mega Candy",
      "Lollipops",
      "Gummy Bears",
    ],
  },
  {
    title: "Drinks",
    img: "/images/drniks.jpeg",
    items: [
      "Coca-Cola (Coke)",
      "Sprite",
      "Mountain Dew",
      "Pepsi",
      "Mazza",
      "Bovonto",
      "Mirinda",
      "Limca",
      "7up",
      "Fanta",
    ],
  },
  {
    title: "Juice",
    img: "/images/juice.jpeg",
    items: [
      "Blueberry Juice",
      "Apple Juice",
      "Watermelon Juice",
      "ABC Juice",
      "Sunrise Blend",
      "Wheatgrass Juice",
      "Ginger Lemon Shot",
      "Graphes Juice",
      "Fruit Mixture",
      "Orange Juice",
      "Green Apple juice",
      "Kiwi Juice",
      "Dragon Fruit Juice",
      "Beetroot Juice",
      "Starwberry Juice",
      "Carrot Juice",
      "Pomegranate Juice"
    ],
  },
  {
    title: "Bread",
    img: "/images/bread.jpeg",
    items: [
      "Flavorful Loaf Bread",
      "Sweet Dessert Bread",
      "Classic Christmas Tree Bread",
      "Moist Cherry Bread",
      "Sweet Potato Bread",
      "Pizza Monkey Bread",
      "Pineapple Jam",
      "Cherry Jam",
      "Ciabatta",
      "Brown Bread",
    ],
  },
  {
    title: "Snacks",
    img: "/images/Savory.jpeg",
    items: [
      "Beetroot Cutlet",
      "Cheese Bread Omelet",
      "Cheesy GarlicRolls",
      "Crispy Honey Mozzarella",
      "Crispy Chicken",
      "Mini Savory Magic Rolls",
      "Rajma Kebab",
      "Cottage Cheese Toast",
      "Crispy Corn",
      "Masala Peanuts",
    ],
  },
  {
    title: "Sweets",
    img: "/images/gulabjam.jpeg",
    items: [
      "Gulab Jamun",
      "Rasgulla",
      "Mysore Pak",
      "Halwa (Carrot, Badam)",
      "Kaju Katli",
      "Peda (Doodh Peda, Malai Peda)",
      "Ladoo (Besan, Boondi)",
      "Barfi (Coconut, Badam)",
      "Jalebi",
      "Kalakand",
    ],
  },
  {
    title: "Dessert",
    img: "/images/dessert.jpeg",
    items: [
      "Donuts",
      "Caramel Pudding",
      "Rice Pudding (Kheer)",
      "Fruit Custard",
      "Nut Clusters",
      "Peanut Butter Cups",
      "Chocolate Mousse",
      "Lemon Posset",
      "Marshmallow Treats",
    ],
  },
  {
    title: "Ice Cream",
    img: "/images/ice.jpeg",
    items: [
      "Kulfi (Malai, Pista, Kesar)",
      "Vanilla",
      "Strawberry",
      "Chocolate",
      "Butterscotch",
      "Charcoal Ice Cream",
      "Lavender Honey",
      "Paan Ice Cream",
      "Red Velvet",
    ],
  },
  {
    title: "Fast Food",
    img: "/images/fastfood.jpeg",
    items: [
      "French Fries",
      "Onion Rings",
      "Paneer Tikka Pizza",
      "Paani Poori",
      "Veg & Chicken Burger",
      "Popcorn Chicken",
      "Fried Chicken (Crispy/Spicy)",
      "Pepperoni Pizza",
      "Noodles",
      "Honey Garlic Wings",
    ],
  },
];

const HorizontalNavbar = () => {
  const navigate = useNavigate(); // ADD THIS

  const handleItemClick = (item) => {
    const encoded = encodeURIComponent(item);
    navigate(`/search?q=${encoded}`);
  };

  return (
    <Container fluid style={{ padding: "16px", backgroundColor: "#f4e5c0" }}>
      <Row
        style={{
          display: "flex",
          flexWrap: "nowrap",
          overflowX: "auto",
          overflowY: "hidden",
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        {categories.map((category, index) => (
          <Col
            key={index}
            style={{
              textAlign: "center",
              margin: "0 8px",
              minWidth: "100px",
              position: "relative",
            }}
          >
            <Dropdown drop="down" autoClose="outside">
              <Dropdown.Toggle
                variant="link"
                className="dropdown-toggle-custom"
                style={{
                  padding: 0,
                  background: "none",
                  border: "none",
                  textAlign: "center",
                  textDecoration: "none",
                }}
              >
                <Image
                  src={category.img}
                  alt={category.title}
                  roundedCircle
                  style={{
                    width: "80px",
                    height: "80px",
                    border: "1px solid #6c757d",
                    transition: "all 0.3s ease",
                  }}
                  className="img-hover"
                />
                <div
                  style={{
                    marginTop: "8px",
                    color: "#c16c0c",
                    fontWeight: "bolder",
                    fontSize: "14px",
                    transition: "all 0.3s ease",
                  }}
                  className="category-title"
                >
                  {category.title}
                </div>
              </Dropdown.Toggle>

              {createPortal(
                <Dropdown.Menu
                  className="animated-dropdown"
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    right: 0,
                    zIndex: 1050,
                    opacity: 1,
                    transform: "translateY(0)",
                    pointerEvents: "auto",
                    transition: "all 0.3s ease-in-out",
                  }}
                >
                  {category.items.map((item, itemIndex) => (
                    <Dropdown.Item
                      key={itemIndex}
                      className="dropdown-item-custom"
                      onClick={() => handleItemClick(item)}
                      style={{
                        opacity: 1,
                        transform: "translateX(0)",
                        transition: "all 0.3s ease-in-out",
                      }}
                    >
                      {item}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>,
                document.body
              )}
            </Dropdown>
          </Col>
        ))}
      </Row>

      <style>
        {`
          .img-hover:hover {
            transform: scale(1.1);
            transition: transform 0.3s ease;
          }

          .category-title:hover {
            color: rgb(134, 237, 50);
            transition: color 0.3s ease;
          }

          .dropdown-item-custom:hover {
            background-color: #ffe5b4;
            color: #000;
            transition: background-color 0.3s ease, color 0.3s ease;
          }

          .dropdown-toggle::after {
            color: #ffd700 !important;
          }

          @media (max-width: 768px) {
            .dropdown-toggle-custom {
              font-size: 12px;
            }

            .dropdown-item-custom {
              font-size: 14px;
            }
          }
        `}
      </style>
    </Container>
  );
};

export default HorizontalNavbar;

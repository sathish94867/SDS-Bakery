// import React, { useEffect, useState } from "react";
// import { useParams, useLocation, useNavigate } from "react-router-dom";
// import { Container, Row, Col, Button, Image, Form } from "react-bootstrap";
// import axios from "axios";
// import { useDispatch } from "react-redux";


// const ProductDetailPage = () => {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const [similarProducts, setSimilarProducts] = useState([]);
//   const dispatch = useDispatch();
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();
//   const location = useLocation();
//   useEffect(() => {
//     axios.get(`http://localhost:8080/api/products/${id}`).then((res) => {
//       setProduct(res.data);

//       // Fetch similar products
//       axios
//         .get(`http://localhost:8080/api/products?category=${res.data.category}`)
//         .then((res) => setSimilarProducts(res.data));
//     });
//   }, [id]);

//   if (!product) return <p>Loading...</p>;
//   const handleAddToCart = async (productId) => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!user) {
//       alert("Please log in to add items to the cart.");
//       navigate("/login");
//       return;
//     }

//     try {
//       await axios.post(`http://localhost:8080/api/cart/add/${user.email}`, {
//         productId,
//         quantity: 1,
//       });
//       alert("Product added to cart.");
//     } catch (error) {
//       console.error("Error adding to cart:", error);
//       setError("Failed to add product to the cart.");
//     }
//   };

//   const handleBuyNow = (productId) => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     if (!user) {
//       alert("Please log in to proceed to buy now.");
//       navigate("/login");
//       return;
//     }

//     navigate(`/buy/${productId}`);
//   };


//   return (
//     <Container className="mt-4">
//       <Row>
//         <Col md={5}>
//           <Image
//             src={`http://localhost:8080/${product.imagePath}`}
//             alt={product.name}
//             fluid
//             style={{ border: "1px solid #ccc", padding: "10px" }}
//           />
//         </Col>

//         <Col md={7}>
//           <h3>{product.name}</h3>
//           <p className="text-muted">{product.category?.toUpperCase() || "Unknown Category"}</p>
//           <h4 className="text-success">${product.price}</h4>
//           <p>{product.description}</p>
//           <p><strong>Available Quantity:</strong> {product.qty}</p>

//           <Form className="my-3">
//             <Form.Label>Enter Pincode:</Form.Label>
//             <Form.Control type="text" placeholder="e.g. 560001" />
//             <Form.Text>Check delivery options</Form.Text>
//           </Form>

//           <div className="d-flex gap-2">
//             <Button variant="warning" onClick={() => handleAddToCart(product.id)}
//             >
//               Add to Cart
//             </Button>
//             <Button variant="danger">Buy Now</Button>
//           </div>

//           <hr />
//           <h5>Highlights</h5>
//           <ul>
//             <li>Soft and Creamy</li>
//             <li>1 Piece</li>
//             <li>Freshly Baked</li>
//           </ul>
//         </Col>
//       </Row>

//       <hr />

//       <h4>Similar Products</h4>
//       <Row className="flex-nowrap overflow-auto" style={{ gap: "1rem" }}>
//         {similarProducts
//           .filter((p) => p.id !== product.id)
//           .map((item) => (
//             <Col key={item.id} style={{ minWidth: "200px" }}>
//               <Image
//                 src={`http://localhost:8080/${item.imagePath}`}
//                 thumbnail
//                 style={{ height: "150px", objectFit: "cover", cursor: "pointer" }}
//                 onClick={() => window.location.href = `/product/${item.id}`}
//               />
//               <p>{item.name}</p>
//               <strong>${item.price}</strong>
//             </Col>
//           ))}
//       </Row>
//     </Container>
//   );
// };

// export default ProductDetailPage;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Image, Form } from "react-bootstrap";
import axios from "axios";
import { useCart } from "../context/CartContext"; // 🔁 CartContext to update cart count

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pincode, setPincode] = useState("");

  const {  updateCartCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsLoading(true);
    setError(null);

    axios
      .get(`http://localhost:8080/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        return axios.get(
          `http://localhost:8080/api/products?category=${res.data.category}`
        );
      })
      .then((res) => {
        setSimilarProducts(res.data);
      })
      .catch((err) => {
        console.error("Error fetching product details:", err);
        setError("Failed to load product details.");
      })
      .finally(() => setIsLoading(false));
  }, [id]);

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
        updateCartCount(); // 🔁 Refresh cart count after adding item
      } catch (error) {
        console.error("Error adding to cart:", error);
        setError("Failed to add product to the cart.");
      }
    };
  
      const handleBuyNow = async (productId) => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        alert("Please log in to proceed to buy now.");
        navigate("/login");
        return;
      }
  
      try {
        const response = await axios.get(`http://localhost:8080/api/products/${productId}`);
        const product = response.data;
  
        const buyNowItem = {
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          imagePath: product.imagePath,
          quantity: 1, // Default quantity for Buy Now
        };
  
        localStorage.setItem("buyNowItem", JSON.stringify(buyNowItem));
        navigate("/buy");
      } catch (error) {
        console.error("Failed to fetch product details for Buy Now", error);
        alert("Something went wrong. Please try again.");
      }
    };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return null;

  return (
    <Container className="mt-4">
      <Row>
        <Col md={5}>
          <Image
            src={`http://localhost:8080/${product.imagePath || "placeholder.jpg"}`}
            alt={product.name}
            fluid
            style={{ border: "1px solid #ccc", padding: "10px" }}
          />
        </Col>

        <Col md={7}>
          <h3>{product.name}</h3>
          <p className="text-muted">
            {product.category?.toUpperCase() || "Unknown Category"}
          </p>
          <h4 className="text-success">${product.price}</h4>
          <p>{product.description}</p>
          <p>
            <strong>Available Quantity:</strong> {product.qty}
          </p>

          <Form className="my-3">
            <Form.Label>Enter Pincode:</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. 560001"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />
            <Form.Text>Check delivery options</Form.Text>
          </Form>

          <div className="d-flex gap-2">
            <Button
              variant="warning"
              onClick={() => handleAddToCart(product.id)}
            >
              Add to Cart
            </Button>
            <Button variant="danger" onClick={() => handleBuyNow(product.id)}>
              Buy Now
            </Button>
          </div>

          <hr />
          <h5>Highlights</h5>
          <ul>
            <li>Soft and Creamy</li>
            <li>1 Piece</li>
            <li>Freshly Baked</li>
          </ul>
        </Col>
      </Row>

      <hr />

      <h4>Similar Products</h4>
      <Row className="flex-nowrap overflow-auto" style={{ gap: "1rem" }}>
        {similarProducts
          .filter((p) => p.id !== product.id)
          .map((item) => (
            <Col key={item.id} style={{ minWidth: "200px" }}>
              <Image
                src={`http://localhost:8080/${item.imagePath || "placeholder.jpg"}`}
                thumbnail
                style={{
                  height: "150px",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
                onClick={() => navigate(`/product/${item.id}`)}
              />
              <p>{item.name}</p>
              <strong>${item.price}</strong>
            </Col>
          ))}
      </Row>
    </Container>
  );
};

export default ProductDetailPage;


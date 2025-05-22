// import React, { useEffect, useState, useContext, useMemo } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   Button,
//   Form,
//   Offcanvas,
//   Spinner,
//   Alert,
// } from "react-bootstrap";
// import { BsCartPlus } from "react-icons/bs";
// import { CartContext } from "../context/CartContext";

// const categoryList = [
//   "bread",
//   "cakes",
//   "candys",
//   "cookies",
//   "dessert",
//   "drinks",
//   "fastfood",
//   "icecream",
//   "juice",
//   "savory",
//   "Snacks",
//   "sweets",
// ];

// const SearchResults = () => {
//   const [products, setProducts] = useState([]);
//   const [selectedCategories, setSelectedCategories] = useState([]);
//   const [sortBy, setSortBy] = useState("");
//   const [showFilter, setShowFilter] = useState(false);
//   const { addToCart } = useContext(CartContext);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const navigate = useNavigate();
//   const location = useLocation();

//   const query = new URLSearchParams(location.search).get("q") || "";
//   const categoryFromURL = new URLSearchParams(location.search).get("category")?.toLowerCase() || "";

//   useEffect(() => {
//     window.scrollTo(0, 0); // Scroll to top on query or category change
//   }, [query, categoryFromURL]);

//   useEffect(() => {
//     setIsLoading(true);
//     axios.get("http://localhost:8080/api/products")
//       .then((res) => {
//         const normalized = res.data.map((p) => ({
//           ...p,
//           category: p.category?.toLowerCase(),
//         }));
//         setProducts(normalized);

//         if (categoryFromURL && categoryList.includes(categoryFromURL)) {
//           setSelectedCategories([categoryFromURL]);
//         }

//         setError(null);
//       })
//       .catch((err) => {
//         console.error("Fetch error:", err);
//         setError("Failed to load products.");
//       })
//       .finally(() => {
//         setIsLoading(false);
//       });
//   }, [categoryFromURL]);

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

//   const handleCategoryChange = (category) => {
//     setSelectedCategories((prev) =>
//       prev.includes(category)
//         ? prev.filter((c) => c !== category)
//         : [...prev, category]
//     );
//     if (window.innerWidth < 768) setShowFilter(false);
//   };

//   const filteredProducts = useMemo(() => {
//     let filtered = [...products];

//     if (query) {
//       const term = query.toLowerCase().trim();
//       filtered = filtered.filter(
//         (p) =>
//           p.name?.toLowerCase().includes(term) ||
//           p.category?.toLowerCase().includes(term)
//       );
//     }

//     if (selectedCategories.length > 0) {
//       filtered = filtered.filter((p) =>
//         selectedCategories.includes(p.category)
//       );
//     }

//     if (sortBy === "priceLowHigh") {
//       filtered.sort((a, b) => a.price - b.price);
//     } else if (sortBy === "priceHighLow") {
//       filtered.sort((a, b) => b.price - a.price);
//     } else if (sortBy === "nameAZ") {
//       filtered.sort((a, b) => a.name.localeCompare(b.name));
//     } else if (sortBy === "nameZA") {
//       filtered.sort((a, b) => b.name.localeCompare(a.name));
//     }

//     return filtered;
//   }, [products, selectedCategories, sortBy, query]);

//   const renderFilters = () => (
//     <div className="p-2">
//       <h5 className="mb-3 text-primary">Filter by Category</h5>
//       {categoryList.sort().map((cat) => (
//         <Form.Check
//           key={cat}
//           type="checkbox"
//           label={cat.charAt(0).toUpperCase() + cat.slice(1)}
//           checked={selectedCategories.includes(cat)}
//           onChange={() => handleCategoryChange(cat)}
//           className="mb-2"
//         />
//       ))}

//       {selectedCategories.length > 0 && (
//         <div className="mt-3">
//           <strong>Active Filters:</strong>
//           <div className="mt-2 d-flex flex-wrap">
//             {selectedCategories.map((cat) => (
//               <span key={cat} className="badge bg-warning text-dark me-2 mb-1">
//                 {cat}
//               </span>
//             ))}
//           </div>
//         </div>
//       )}

//       <hr />
//       <h5 className="mb-3 text-primary">Sort by</h5>
//       <Form.Select
//         value={sortBy}
//         onChange={(e) => setSortBy(e.target.value)}
//         className="mb-3"
//       >
//         <option value="">Select</option>
//         <option value="priceLowHigh">Price: Low to High</option>
//         <option value="priceHighLow">Price: High to Low</option>
//         <option value="nameAZ">Name: A-Z</option>
//         <option value="nameZA">Name: Z-A</option>
//       </Form.Select>

//       <Button
//         variant="outline-danger"
//         size="sm"
//         onClick={() => {
//           setSelectedCategories([]);
//           setSortBy("");
//           setShowFilter(false);
//         }}
//       >
//         Clear Filters
//       </Button>
//     </div>
//   );

//   return (
//     <Container className="mt-4">
//       <div className="d-md-none d-flex justify-content-end mb-3">
//         <Button variant="outline-primary" onClick={() => setShowFilter(true)}>
//           Show Filters
//         </Button>
//       </div>

//       <h4 className="mb-4">
//         {query && (
//           <>
//             {/* Search Results for: <span className="text-primary">"{query}"</span> */}
//           </>
//         )}
//         {!query && categoryFromURL && (
//           <>
//             {/* Showing Category: <span className="text-primary">"{categoryFromURL}"</span> */}
//           </>
//         )}
//       </h4>

//       {error && <Alert variant="danger">{error}</Alert>}

//       <Row>
//         <Col md={3} className="d-none d-md-block bg-light rounded p-3 shadow-sm">
//           {renderFilters()}
//         </Col>

//         <Col md={9}>
//           {isLoading ? (
//             <div className="text-center mt-5">
//               <Spinner animation="border" variant="primary" />
//               <p className="mt-3">Loading products...</p>
//             </div>
//           ) : (
//             <Row>
//               {filteredProducts.length === 0 ? (
//                 <Col>
//                   <p>No products matched your filters or search.</p>
//                 </Col>
//               ) : (
//                 filteredProducts.map((product) => (
//                   <Col md={4} sm={6} xs={12} className="mb-4" key={product.id}>
//                     <Card className="h-100 shadow-sm rounded-4 hover-shadow">
//                       <Card.Img
//                         variant="top"
//                         src={
//                           product.imagePath
//                             ? `http://localhost:8080/${product.imagePath}`
//                             : "/placeholder.jpg"
//                         }
//                         height="200"
//                         style={{
//                           objectFit: "cover",
//                           cursor: "pointer",
//                           borderTopLeftRadius: "0.8rem",
//                           borderTopRightRadius: "0.8rem",
//                         }}
//                         onClick={() => navigate(`/product/${product.id}`)}
//                       />
//                       <Card.Body className="d-flex flex-column justify-content-between">
//                         <div>
//                           <Card.Title className="text-primary fw-bold">
//                             {product.name}
//                           </Card.Title>
//                           <Card.Text className="text-success fw-semibold">
//                             ${product.price}
//                           </Card.Text>
//                         </div>
//                         <Button
//                           variant="outline-primary"
//                           className="w-100 mt-2"
//                           onClick={() => handleAddToCart(product.id)}
//                         >
//                           <BsCartPlus className="me-2" />
//                           Add to Cart
//                         </Button>
//                         <Button
//                           variant="success"
//                           className="w-100 mt-2"
//                           onClick={() => handleBuyNow(product.id)}
//                         >
//                           Buy Now
//                         </Button>
//                       </Card.Body>
//                     </Card>
//                   </Col>
//                 ))
//               )}
//             </Row>
//           )}
//         </Col>
//       </Row>

//       <div className="d-md-none">
//         <Offcanvas
//           show={showFilter}
//           onHide={() => setShowFilter(false)}
//           placement="end"
//         >
//           <Offcanvas.Header closeButton>
//             <Offcanvas.Title>Filters</Offcanvas.Title>
//           </Offcanvas.Header>
//           <Offcanvas.Body>{renderFilters()}</Offcanvas.Body>
//         </Offcanvas>
//       </div>
//     </Container>
//   );
// };

// export default SearchResults;





import React, { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Offcanvas,
} from "react-bootstrap";
import { BsCartPlus } from "react-icons/bs";
import { useCart } from "../context/CartContext"; // 🔁 CartContext to update cart count


const categoryList = [
  "bread",
  "cakes",
  "candys",
  "cookies",
  "dessert",
  "drinks",
  "fastfood",
  "icecream",
  "juice",
  "savory",
  "snakes",
  "sweets",
];

const SearchResults = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  // const { addToCart } = useContext(CartContext);

  const [ setError] = useState(null);
  const {  updateCartCount } = useCart();

  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search).get("q") || "";
  const categoryFromURL = new URLSearchParams(location.search).get("category")?.toLowerCase() || "";

  useEffect(() => {
    axios.get("http://localhost:8080/api/products").then((res) => {
      const normalized = res.data.map((p) => ({
        ...p,
        category: p.category?.toLowerCase(),
      }));
      setProducts(normalized);

      if (categoryFromURL && categoryList.includes(categoryFromURL)) {
        setSelectedCategories([categoryFromURL]);
      }
    });
  }, [categoryFromURL]);

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    if (window.innerWidth < 768) setShowFilter(false);
  };

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (query) {
      const term = query.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          p.name?.toLowerCase().includes(term) ||
          p.category?.toLowerCase().includes(term)
      );
    }

    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    if (sortBy === "priceLowHigh") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHighLow") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "nameAZ") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "nameZA") {
      filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    return filtered;
  }, [products, selectedCategories, sortBy, query]);

  const renderFilters = () => (
    <div className="p-2">
      <h5 className="mb-3 text-primary">Filter by Category</h5>
      {categoryList.sort().map((cat) => (
        <Form.Check
          key={cat}
          type="checkbox"
          label={cat.charAt(0).toUpperCase() + cat.slice(1)}
          checked={selectedCategories.includes(cat)}
          onChange={() => handleCategoryChange(cat)}
          className="mb-2"
        />
      ))}

      {selectedCategories.length > 0 && (
        <div className="mt-3">
          <strong>Active Filters:</strong>
          <div className="mt-2 d-flex flex-wrap">
            {selectedCategories.map((cat) => (
              <span key={cat} className="badge bg-warning text-dark me-2 mb-1">
                {cat}
              </span>
            ))}
          </div>
        </div>
      )}

      <hr />
      <h5 className="mb-3 text-primary">Sort by</h5>
      <Form.Select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="mb-3"
      >
        <option value="">Select</option>
        <option value="priceLowHigh">Price: Low to High</option>
        <option value="priceHighLow">Price: High to Low</option>
        <option value="nameAZ">Name: A-Z</option>
        <option value="nameZA">Name: Z-A</option>
      </Form.Select>

      <Button
        variant="outline-danger"
        size="sm"
        onClick={() => {
          setSelectedCategories([]);
          setSortBy("");
          setShowFilter(false);
        }}
      >
        Clear Filters
      </Button>
    </div>
  );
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

  return (
    <Container className="mt-4">
      <div className="d-md-none d-flex justify-content-end mb-3">
        <Button variant="outline-primary" onClick={() => setShowFilter(true)}>
          Show Filters
        </Button>
      </div>

      <h4 className="mb-4">
        {query && (
          <>
            Search Results for:{" "}
            <span className="text-primary">"{query}"</span>
          </>
        )}
        {!query && categoryFromURL && (
          <>
            Showing Category:{" "}
            <span className="text-primary">"{categoryFromURL}"</span>
          </>
        )}
      </h4>

      <Row>
        <Col md={3} className="d-none d-md-block bg-light rounded p-3 shadow-sm">
          {renderFilters()}
        </Col>

        <Col md={9}>
          <Row>
            {filteredProducts.length === 0 ? (
              <Col>
                <p>No results found.</p>
              </Col>
            ) : (
              filteredProducts.map((product) => (
                <Col md={4} sm={6} xs={12} className="mb-4" key={product.id}>
                  <Card
                    className="h-100 rounded-4 border shadow"
                    style={{
                      backgroundColor: "whitesmoke",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.03)";
                      e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                    }}
                  >
                    <Card.Img
                      variant="top"
                      src={
                        product.imagePath
                          ? `http://localhost:8080/${product.imagePath}`
                          : "/placeholder.jpg"
                      }
                      height="200"
                      style={{
                        objectFit: "cover",
                        borderTopLeftRadius: "0.8rem",
                        borderTopRightRadius: "0.8rem",
                      }}
                      onClick={() => navigate(`/product/${product.id}`)}
                    />
                    <Card.Body className="d-flex flex-column justify-content-between">
                      <div>
                        <Card.Title
                          className="fw-bold"
                          style={{
                            fontSize: "1.1rem",
                            color: "#000",
                            fontFamily: "Segoe UI, sans-serif",
                          }}
                        >
                          {product.name}
                        </Card.Title>

                        <Card.Text
                          style={{
                            color: "green",
                            fontWeight: "600",
                            marginBottom: "5px",
                          }}
                        >
                          ${product.price}
                        </Card.Text>

                        <Card.Text
                          style={{
                            fontSize: "0.9rem",
                            color: "#000",
                            minHeight: "60px",
                            marginBottom: "10px",
                          }}
                        >
                          {product.description
                            ? product.description.slice(0, 100) + "..."
                            : "No description available."}
                        </Card.Text>
                      </div>

                      <div className="mt-auto">
                        <Button
                        onClick={() => handleAddToCart(product.id)}

                          variant="warning"
                          style={{
                            color: "#000",
                            border: "none",
                            borderRadius: "8px",
                            padding: "12px",
                            fontWeight: "bold",
                            fontSize: "0.95rem",
                            width: "100%",
                            marginBottom: "10px",
                            transition: "0.3s",
                          }}
                        >
                          <BsCartPlus style={{ marginRight: "8px" }} />
                          Add to Cart
                        </Button>

                        <Button
                          variant="danger"
                          onClick={() => handleBuyNow(product.id)}
                          style={{
                            borderRadius: "8px",
                            padding: "12px",
                            fontWeight: "bold",
                            fontSize: "0.95rem",
                            width: "100%",
                            color: "#fff",
                            boxShadow: "0 4px 8px rgba(255,193,7,0.3)",
                            transition: "0.3s",
                          }}
                        >
                          Buy Now
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            )}
          </Row>
        </Col>
      </Row>

      {/* Offcanvas filter for mobile */}
      <div className="d-md-none">
        <Offcanvas
          show={showFilter}
          onHide={() => setShowFilter(false)}
          placement="end"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Filters</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>{renderFilters()}</Offcanvas.Body>
        </Offcanvas>
      </div>
    </Container>
  );
};

export default SearchResults;
import React, { useState, useEffect } from "react";
import {
  Button,
  Form,
  Table,
  Modal,
  Card,
  Container,
  Row,
  Col,
  Toast,
  ToastContainer,
} from "react-bootstrap";
import axios from "axios";

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    qty: "",
    category: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const categories = [
    "cakes", "savory", "cookies", "candys", "drinks", "juice", "bread",
    "snacks", "sweets", "dessert", "icecream", "fastfood"
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = products;
    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (categoryFilter) {
      filtered = filtered.filter((p) => p.category === categoryFilter);
    }
    setFilteredProducts(filtered);
  }, [products, searchQuery, categoryFilter]);

  const fetchProducts = () => {
    axios.get("http://localhost:8080/api/products").then((res) => {
      setProducts(res.data);
    });
  };

  const showNotification = (message) => {
    setToastMessage(message);
    setShowToast(true);
  };

  const handleFileChange = (e) => setSelectedFile(e.target.files[0]);

  const addProduct = () => {
    const formData = new FormData();
    Object.entries(newProduct).forEach(([k, v]) => formData.append(k, v));
    formData.append("image", selectedFile);

    axios
      .post("http://localhost:8080/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        fetchProducts();
        setNewProduct({ name: "", price: "", description: "", qty: "", category: "" });
        setSelectedFile(null);
        showNotification("Product added successfully!");
      });
  };

  const deleteProduct = (id) => {
    axios.delete(`http://localhost:8080/api/products/${id}`).then(() => {
      fetchProducts();
      showNotification("Product deleted.");
    });
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  const handleEditSave = () => {
    const formData = new FormData();
    Object.entries(editingProduct).forEach(([k, v]) => formData.append(k, v));
    if (selectedFile) formData.append("image", selectedFile);

    axios
      .put(`http://localhost:8080/api/products/${editingProduct.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        fetchProducts();
        setShowModal(false);
        setSelectedFile(null);
        showNotification("Product updated.");
      });
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const appStyles = {
    backgroundColor: darkMode ? "#121212" : "#f8f9fa",
    color: darkMode ? "#fff" : "#212529",
    minHeight: "100vh",
    padding: "20px",
  };

  const cardStyles = {
    backgroundColor: darkMode ? "#1e1e1e" : "#fff",
    color: darkMode ? "#fff" : "#000",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    border: "none",
  };

  const inputStyle = {
    backgroundColor: darkMode ? "#333" : "#fff",
    color: darkMode ? "#fff" : "#000",
    border: "1px solid #ced4da",
  };

  const imgStyle = {
    width: "50px",
    height: "50px",
    objectFit: "cover",
    borderRadius: "4px",
  };

  return (
    <div style={appStyles}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Product Management</h2>
          <Form.Check
            type="switch"
            label="Dark Mode"
            checked={darkMode}
            onChange={toggleDarkMode}
          />
        </div>

        {/* Search & Filter */}
        <Card style={cardStyles} className="p-3 mb-4">
          <Row className="gy-3">
            <Col md={6}>
              <Form.Control
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={inputStyle}
              />
            </Col>
            <Col md={4}>
              <Form.Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={inputStyle}
              >
                <option value="">Filter by category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={2}>
              <Button
                variant="secondary"
                className="w-100"
                onClick={() => {
                  setSearchQuery("");
                  setCategoryFilter("");
                }}
              >
                Reset
              </Button>
            </Col>
          </Row>
        </Card>

        {/* Add Product Form */}
        <Card style={cardStyles} className="p-4 mb-4">
          <Card.Title className="mb-3">Add New Product</Card.Title>
          <Form>
            <Row className="gy-3">
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    placeholder="Product name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    style={inputStyle}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label>Price</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="₹"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    style={inputStyle}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label>Quantity</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Qty"
                    value={newProduct.qty}
                    onChange={(e) => setNewProduct({ ...newProduct, qty: e.target.value })}
                    style={inputStyle}
                  />
                </Form.Group>
              </Col>
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Description</Form.Label>
                  <Form.Control
                    placeholder="Short description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    style={inputStyle}
                  />
                </Form.Group>
              </Col>
              <Col md={2}>
                <Form.Group>
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="">Select</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Image</Form.Label>
                  <Form.Control type="file" onChange={handleFileChange} style={inputStyle} />
                </Form.Group>
              </Col>
              <Col md={2} className="d-flex align-items-end">
                <Button variant="success" onClick={addProduct} className="w-100">
                  Add Product
                </Button>
              </Col>
            </Row>
          </Form>
        </Card>

        {/* Product Table */}
        <Card style={cardStyles}>
          <Card.Body>
            <Card.Title>Product List</Card.Title>
            <div className="table-responsive">
              <Table striped bordered hover className="text-center">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Desc</th>
                    <th>Qty</th>
                    <th>Category</th>
                    <th>Image</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>₹{p.price}</td>
                      <td>{p.description}</td>
                      <td>{p.qty}</td>
                      <td>{p.category}</td>
                      <td>
                        {p.imagePath && (
                          <img src={`http://localhost:8080/${p.imagePath}`} alt={p.name} style={imgStyle} />
                        )}
                      </td>
                      <td>
                        <Button size="sm" variant="warning" onClick={() => handleEditClick(p)}>Edit</Button>{" "}
                        <div><br /></div>
                        <Button size="sm" variant="danger" onClick={() => deleteProduct(p.id)}>Delete</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Card.Body>
        </Card>

        {/* Edit Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Edit Product</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {editingProduct && (
              <Form>
                <Form.Group className="mb-2">
                  <Form.Control
                    placeholder="Name"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Control
                    placeholder="Price"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Control
                    placeholder="Description"
                    value={editingProduct.description}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Control
                    placeholder="Qty"
                    value={editingProduct.qty}
                    onChange={(e) => setEditingProduct({ ...editingProduct, qty: e.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Select
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                  >
                    <option value="">Category</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group>
                  <Form.Control type="file" onChange={handleFileChange} />
                </Form.Group>
              </Form>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
            <Button variant="primary" onClick={handleEditSave}>Save</Button>
          </Modal.Footer>
        </Modal>

        {/* Toast Notification */}
        <ToastContainer position="bottom-end" className="p-3">
          <Toast bg="success" onClose={() => setShowToast(false)} show={showToast} delay={3000} autohide>
            <Toast.Body className="text-white">{toastMessage}</Toast.Body>
          </Toast>
        </ToastContainer>
      </Container>
    </div>
  );
};

export default ProductManagement;

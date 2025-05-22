import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import {
  Container,
  Table,
  Button,
  Image,
  Alert,
  Spinner,
} from "react-bootstrap";
import { useCart } from "../context/CartContext";

const CartPage = () => {
  const { setCartCount } = useCart();
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [updatingQty, setUpdatingQty] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Fetch cart items
  const fetchCartItems = useCallback(async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      setError("Please login to view your cart.");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:8080/api/cart/user?email=${user.email}`
      );

      const itemPromises = response.data.map(async (item) => {
        const productResponse = await axios.get(
          `http://localhost:8080/api/products/${item.productId}`
        );
        return {
          ...item,
          product: productResponse.data,
        };
      });

      const itemsWithDetails = await Promise.all(itemPromises);
      setCartItems(itemsWithDetails);
      setCartCount(itemsWithDetails.length);
    } catch (error) {
      console.error("Error fetching cart items:", error);
      setError("");
    } finally {
      setLoading(false);
    }
  }, [navigate, setCartCount]);

  // Clear cart after order
  const clearCartAfterOrder = useCallback(async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    try {
      await axios.delete(
        `http://localhost:8080/api/cart/clear?email=${user.email}`
      );
      setCartItems([]);
      setCartCount(0);
      setSuccess("Cart cleared after placing the order.");
    } catch (error) {
      console.error("Failed to clear cart:", error);
      setError("Failed to clear cart after order.");
    }
  }, [setCartCount]);

  useEffect(() => {
    fetchCartItems();
  }, [fetchCartItems]);

  useEffect(() => {
    if (location.state?.clearCart) {
      clearCartAfterOrder();
    }
  }, [location.state, clearCartAfterOrder]);

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess("");
        setError("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  // Remove item from cart
  const handleRemoveItem = async (productId) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login to remove item.");
      return;
    }

    try {
      await axios.delete("http://localhost:8080/api/cart/remove", {
        data: {
          userEmail: user.email,
          productId: productId,
        },
      });

      const updatedItems = cartItems.filter(
        (item) => item.productId !== productId
      );
      setCartItems(updatedItems);
      setCartCount(updatedItems.length);
      setSuccess("Item removed from cart.");
    } catch (error) {
      console.error(error);
      setError("Failed to remove product from the cart.");
    }
  };

  // Change quantity
  const handleQuantityChange = async (productId, change) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login to update quantity.");
      return;
    }

    const itemToUpdate = cartItems.find((item) => item.productId === productId);
    const newQuantity = itemToUpdate.quantity + change;

    if (newQuantity <= 0) return;

    setUpdatingQty(productId);

    const updatedItems = cartItems.map((item) =>
      item.productId === productId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedItems);

    try {
      await axios.put("http://localhost:8080/api/cart/update", {
        userEmail: user.email,
        productId: productId,
        quantity: newQuantity,
      });
    } catch (error) {
      console.error("Error updating quantity:", error);
      setError("Failed to update product quantity.");
    } finally {
      setUpdatingQty(null);
    }
  };

  // Proceed to checkout
  const handleProceedToBuy = () => {
    if (cartItems.length === 0) {
      alert("No products in cart.");
      return;
    }

    const formattedItems = cartItems.map((item) => ({
      productId: item.productId,
      name: item.product.name,
      price: item.product.price,
      qty: item.quantity,
      imagePath: item.product.imagePath,
    }));

    navigate("/buy", {
      state: { cartItems: formattedItems },
    });
  };

  // Total calculation
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.product.price || 0;
      return total + price * item.quantity;
    }, 0);
  };

  return (
    <Container className="mt-4">
      <h2>Your Cart</h2>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      {loading ? (
        <div className="text-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.productId}>
                <td>
                  <Image
                    src={`http://localhost:8080/uploads/${item.product.imagePath}`}
                    alt={item.product.name || "Product"}
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                    onError={(e) => (e.target.src = "/fallback.jpg")}
                  />
                </td>
                <td>{item.product.name}</td>
                <td>₹{item.product.price}</td>
                <td>
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    disabled={item.quantity <= 1 || updatingQty === item.productId}
                    onClick={() => handleQuantityChange(item.productId, -1)}
                  >
                    -
                  </Button>{" "}
                  {item.quantity}{" "}
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    disabled={updatingQty === item.productId}
                    onClick={() => handleQuantityChange(item.productId, 1)}
                  >
                    +
                  </Button>
                </td>
                <td>₹{item.product.price * item.quantity}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleRemoveItem(item.productId)}
                  >
                    Remove
                  </Button>
                </td>
              </tr>
            ))}
            <tr>
              <td colSpan="4" className="text-end fw-bold">
                Total:
              </td>
              <td colSpan="2" className="fw-bold">
                ₹{calculateTotal()}
              </td>
            </tr>
            <tr>
              <td colSpan="6" className="text-center">
                <Button variant="success" onClick={handleProceedToBuy}>
                  Proceed to Buy Now
                </Button>
              </td>
            </tr>
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default CartPage;

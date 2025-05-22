import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search, User, ShoppingCart, Shield } from "lucide-react";
import "./Header.css";
import LoginPage from "./LoginPage";
import axios from "axios";
import { useSelector } from "react-redux";
import { SearchContext } from "../context/SearchContext";
import { Badge } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { AuthContext } from "../AuthContext";


const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [totalSales, setTotalSales] = useState(0);
  const [query, setQuery] = useState("");
  const [showLogoutAnimation, setShowLogoutAnimation] = useState(false); // ✅ NEW
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useContext(AuthContext);

  const { cartCount, setCartCount, updateCartCount } = useCart();


  const cartItems = useSelector((state) => state.cart);
  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const { setSearchTerm } = useContext(SearchContext);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setIsLoggedIn(!!user);
    setIsAdmin(user?.role === "ADMIN");
    setShowLogin(false);
    setShowDropdown(false);

    if (user?.role === "ADMIN") {
      fetchTotalSales();
    }
    updateCartCount();
  }, [location, updateCartCount]);

  const fetchTotalSales = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/orders/total-sales", {
        headers: {
          Authorization: `Bearer ${JSON.parse(localStorage.getItem("user"))?.token}`,
        },
      });
      setTotalSales(response.data.totalSales || 0);
    } catch (error) {
      console.error("Error fetching total sales:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() === "") return;
    setSearchTerm(query);
    navigate(`/search?q=${query}`);
  };

  const handleLogout = () => {
    setShowLogoutAnimation(true); // ✅ Start animation
    setTimeout(() => {
      localStorage.removeItem("user");
      localStorage.removeItem("cart");
      logout();
      navigate("/");
      setIsLoggedIn(false);
      setIsAdmin(false);
      setShowDropdown(false);
      setCartCount(0);
      updateCartCount(); // Recalculate cart count on logout
      setShowLogoutAnimation(false); // ✅ Hide animation after logout
      navigate("/");
    }, 2000); // 2 seconds delay
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <>
      <header className="header">
        <div className="header-container">
          <div
            className="logo"
            onClick={() => navigate(isAdmin ? "/admin-dashboard" : "/")}
            role="button"
            tabIndex={0}
            aria-label="Home"
          >
            <img src="/images/logo.png" alt="Bakery Logo" className="logo-img" />
            <span className="title">SDS Bakery</span>
          </div>

          {!isAdmin && (
            <form className="search-bar" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search for cakes, pastries..."
                className="search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
              />
              <button type="submit" className="search-btn" aria-label="Search">
                <Search className="search-icon" size={18} />
              </button>
            </form>
          )}

          <div className="icon-group">
            {isLoggedIn ? (
              <div className="user-dropdown" ref={dropdownRef}>
                <button
                  className="icon-wrapper"
                  onClick={toggleDropdown}
                  aria-label={isAdmin ? "Admin Account" : "User Account"}
                  aria-expanded={showDropdown}
                >
                  {isAdmin ? (
                    <Shield className="icon admin-icon" size={30} />
                  ) : (
                    <User className="icon" size={30} />
                  )}
                </button>
                {showDropdown && (
                  <div className="dropdown-content">
                    <div className="dropdown-email">
                      {JSON.parse(localStorage.getItem("user"))?.email}
                      {isAdmin && <span className="admin-badge">Admin</span>}
                    </div>

                    {isAdmin && (
                      <div className="dropdown-sales">
                        <span>Total Sales:</span>
                        <span className="sales-amount">${totalSales.toFixed(2)}</span>
                      </div>
                    )}

                    <button
                      onClick={() => {
                        navigate(isAdmin ? "/admin-dashboard" : "/account");
                        setShowDropdown(false);
                      }}
                      className="dropdown-item"
                    >
                      {isAdmin ? "Dashboard" : "My Account"}
                    </button>

                    {!isAdmin && (
                      <>
                        <button
                          onClick={() => {
                            navigate("/myorders");
                            setShowDropdown(false);
                          }}
                          className="dropdown-item"
                        >
                          My Orders
                        </button>
                        <button
                          className="icon-wrapper cart-icon mobile-cart"
                          onClick={() => {
                            navigate("/cart");
                            setShowDropdown(false);
                          }}
                        >
                          {cartItemsCount > 0 && (
                            <span className="badge">{Math.min(cartItemsCount, 99)}</span>
                          )}
                        </button>
                      </>
                    )}

                    <button onClick={handleLogout} className="dropdown-item logout">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                className="icon-wrapper"
                onClick={() => setShowLogin(true)}
                aria-label="Login"
              >
                <User className="icon" size={30} />
              </button>
            )}

            {!isAdmin && (
              <div className="position-relative">
                <button
                  className="icon-wrapper cart-icon"
                  onClick={() => navigate("/cart")}
                  aria-label="Shopping Cart"
                >
                  <ShoppingCart className="icon" size={30} />
                </button>
                {cartCount > 0 && (
                  <Badge
                    pill
                    bg="danger"
                    className="position-absolute top-0 start-100 translate-middle"
                    style={{ fontSize: "0.75rem", padding: "0.3em 0.5em" }}
                  >
                    {cartCount}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {showLogin && (
        <LoginPage
          onClose={() => setShowLogin(false)}
          onLoginSuccess={(user) => {
            setShowLogin(false);
            setIsLoggedIn(true);
            updateCartCount(); // Ensure cart count is set after login
            setIsAdmin(user?.role === "ADMIN");
            if (user?.role === "ADMIN") {
              fetchTotalSales();
              navigate("/admin-dashboard");
            } else {
              navigate("/user-dashboard");
            }
          }}
        />
      )}

      {/* 🔥 Logout Animation Overlay */}
      {showLogoutAnimation && (
        <div className="logout-overlay">
          <div className="logout-message">👋 Logging out...</div>
        </div>
      )}
    </>
  );
};

export default Header;

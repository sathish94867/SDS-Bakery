import React, { useContext }  from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";

// Components
import Header from "./components/Header";
import HorizontalNavbar from "./navbar";
import Footer from "./components/Footer";
import CartPage from "./components/CartPage";
import BuyNowPage from "./components/BuyNowPage";
import MyOrdersPage from "./components/MyOrdersPage";
import OrderDetailsPage from "./components/OrderDetailsPage";
import OrderManagement from "./components/OrderManagement";
import Reports from "./components/Reports";
import ProductManagement from "./components/ProductManagement";
import DeliveryInfo from "./components/DeliveryInfo";
import ContactUs from "./components/Contact";
import AboutUs from "./components/AboutUs";
import Dashboard from "./components/Dashboard";

// Pages
import ProductDetailPage from "./pages/ProductDetailPage";
import SearchResults from "./pages/SearchResults";
import Banner from "./pages/banner";
import AdminNavbar from "./components/AdminNavbar";


// Context
import { useAuth,AuthContext  } from "./AuthContext";

// Notifications
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import LoginPage from "./components/LoginPage";

// ✅ Wrapper to inject navigation for close button
const LoginPageWithClose = () => {
  const navigate = useNavigate();
  const handleClose = () => {
    navigate("/"); // You can change this to another route if needed
  };

  const handleLoginSuccess = (user) => {
    console.log("Logged in:", user);
    navigate("/"); // Navigate after successful login
  };

  return (
    <LoginPage onClose={handleClose} onLoginSuccess={handleLoginSuccess} />
  );
};

const App = () => {
  const { user } = useAuth();
  const { userType, logout } = useContext(AuthContext);

  const ProtectedRoute = ({ element, redirectTo }) => {
    return user ? element : <Navigate to={redirectTo} />;
  };

  const AdminRoute = ({ element }) => {
    return user && user.isAdmin ? element : <Navigate to="/" />;
  };

  return (
    <Router>
     <Header onLogout={logout} />
      {userType === "admin" ? <AdminNavbar /> : <HorizontalNavbar />}
      <Routes>
      <Route path="/" element={userType === "admin" ? <Navigate to="/admin-dashboard" /> : <Banner />} />
      <Route path="/login" element={<LoginPageWithClose />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/buy/:productId" element={<BuyNowPage />} />
        <Route path="/buy" element={<BuyNowPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/myorders" element={<MyOrdersPage />} />
        <Route path="/order-details/:orderId/:productId" element={<OrderDetailsPage />} />

        {/* Protected & Admin Routes */}
        <Route path="/orders" element={<OrderManagement />} />
        <Route path="/addproducts" element={<ProductManagement />} />
        <Route path="/reports" element={<Reports />} />

        {/* Static Pages */}
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/delivery-info" element={<DeliveryInfo />} />
        <Route path="/admin-dashboard" element={userType === "admin" ? <Dashboard /> : <Navigate to="/" />} />

        {/* 404 */}
        <Route path="*" element={<h2 className="text-center mt-5">404 - Page Not Found</h2>} />
      </Routes>

      <ToastContainer position="top-center" autoClose={2000} />
      <Footer />
    </Router>
  );
};

export default App;




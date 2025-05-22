import React, { useState, useContext } from "react";
import axios from "axios";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { X, Shield, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "./LoginPage.css";
import { AuthContext } from "../AuthContext"; // ✅ Import context

const LoginPage = ({ onClose, onLoginSuccess }) => {
  const { login } = useContext(AuthContext); // ✅ Access login from context
  const [isActive, setIsActive] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePassword = (password) => password.length >= 6;

  const handleRegisterChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    if (!validatePassword(formData.password)) {
      setError("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/api/user/register", {
        name: formData.name,
        email: formData.email,
        mobile: formData.mobile,
        password: formData.password,
      });

      setError(null);
      toast.success(response.data.message || "Registration successful!");
      setIsActive(false);
    } catch (error) {
      setError(error.response?.data?.message || "Registration failed! Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!validateEmail(loginData.email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/api/auth/admin/login", loginData);
      const admin = response.data;

      login("admin", admin); // ✅ Use context to set user and type
      setError(null);
      toast.success("Admin Login Successful!");
      setShowSuccessAnimation(true);

      setTimeout(() => {
        if (onLoginSuccess) onLoginSuccess(admin);
        navigate("/admin-dashboard");
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || "Invalid admin credentials!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!validateEmail(loginData.email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/api/auth/login", loginData);
      const user = response.data;

      login("user", user); // ✅ Use context to set user and type
      setError(null);
      toast.success("Login successful!");
      setShowSuccessAnimation(true);

      setTimeout(() => {
        if (onLoginSuccess) onLoginSuccess(user);
        navigate("/");
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || "Invalid email or password!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="login-modal">
        <button className="close-btn" onClick={onClose} aria-label="Close">
          <X size={24} />
        </button>

        <Container id="container" className={`login-container ${isActive ? "active" : ""}`}>
          {/* Sign Up Form */}
          <div className="form-container sign-up">
            <Form onSubmit={handleRegisterSubmit}>
              <h1 style={{ color: "#8F4111" }}>Create Account</h1>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form.Control type="text" name="name" placeholder="Name" className="mb-2" onChange={handleRegisterChange} required />
              <Form.Control type="email" name="email" placeholder="Email" className="mb-2" onChange={handleRegisterChange} required />
              <Form.Control type="tel" name="mobile" placeholder="Mobile No" className="mb-2" onChange={handleRegisterChange} required />
              <Form.Control type="password" name="password" placeholder="Password" className="mb-2" onChange={handleRegisterChange} required minLength={6} />
              <Form.Control type="password" name="confirmPassword" placeholder="Confirm Password" className="mb-2" onChange={handleRegisterChange} required minLength={6} />
              <Button variant="primary" type="submit" disabled={isLoading}>
                {isLoading ? "Processing..." : "Sign Up"}
              </Button>
            </Form>
          </div>

          {/* Sign In Form */}
          <div className="form-container sign-in">
            <Form onSubmit={isAdminLogin ? handleAdminLoginSubmit : handleUserLoginSubmit}>
              <h1 style={{ color: "#8F4111" }}>
                {isAdminLogin ? (
                  <>
                    <Shield size={20} style={{ marginRight: "10px" }} />
                    Admin Login
                  </>
                ) : "User Login"}
              </h1>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form.Control type="email" name="email" placeholder="Email" className="mb-2" onChange={handleLoginChange} required />
              <Form.Control type="password" name="password" placeholder="Password" className="mb-2" onChange={handleLoginChange} required />

              {!isAdminLogin && (
                <>
                  <a href="/forgot-password" className="forgot-password">Forgot Your Password?</a>
                  <div className="admin-login-toggle">
                    <Button variant="outline-secondary" size="sm" onClick={() => setIsAdminLogin(true)}>
                      <Shield size={16} style={{ marginRight: "5px" }} />
                      Admin Login
                    </Button>
                  </div>
                </>
              )}

              {isAdminLogin && (
                <div className="user-login-toggle">
                  <Button variant="outline-secondary" size="sm" onClick={() => setIsAdminLogin(false)}>
                    <User size={16} style={{ marginRight: "5px" }} />
                    User Login
                  </Button>
                </div>
              )}

              <Button variant="primary" type="submit" disabled={isLoading}>
                {isLoading ? "Logging in..." : isAdminLogin ? "Admin Login" : "User Login"}
              </Button>
            </Form>
          </div>

          {/* Toggle Container */}
          <div className="toggle-container">
            <div className="toggle">
              <div className="toggle-panel toggle-left">
                <h1>Welcome Back!</h1>
                <p>Enter your personal details to use all site features</p>
                <Button variant="outline-light" className="hidden" onClick={() => setIsActive(false)} disabled={isLoading}>
                  Sign In
                </Button>
              </div>
              <div className="toggle-panel toggle-right">
                <h1>Hello, Friend!</h1>
                <p>Register with your personal details to use all site features</p>
                <Button variant="outline-light" className="hidden" onClick={() => setIsActive(true)} disabled={isLoading}>
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        </Container>

        <ToastContainer position="top-center" autoClose={2000} />

        {showSuccessAnimation && (
          <div className="success-animation-overlay">
            <div className="success-message">✅ Login Successful!</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;

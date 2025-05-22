import React, { createContext, useContext, useState, useEffect } from "react";

// Create context
export const AuthContext = createContext();

// AuthProvider component
export const AuthProvider = ({ children }) => {
  // Safely initialize `user` from localStorage
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;
    } catch (err) {
      console.error("Failed to parse stored user:", err);
      return null;
    }
  });

  // Initialize `userType`
  const [userType, setUserType] = useState(() => {
    return localStorage.getItem("userType") || "user";
  });

  // Determine if user is admin
  const isAdmin = userType === "admin";

  // Login method
  const login = (type, userData) => {
    try {
      if (userData && typeof userData === "object") {
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
      } else {
        localStorage.removeItem("user");
        setUser(null);
      }
      localStorage.setItem("userType", type);
      setUserType(type);
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  // Logout method
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userType");
    setUser(null);
    setUserType("user");
  };

  // Keep in sync across tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === "userType") {
        setUserType(e.newValue || "user");
      }
      if (e.key === "user") {
        try {
          setUser(e.newValue && e.newValue !== "undefined" ? JSON.parse(e.newValue) : null);
        } catch {
          setUser(null);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        userType,
        isAdmin,
        setUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use authentication context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

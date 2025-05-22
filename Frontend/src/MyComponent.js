// src/MyComponent.js

import React, { useEffect } from "react";
import { useAuth } from "../context/AuthContext"; // Import useAuth hook

const MyComponent = () => {
  const { user } = useAuth() || {}; // Safe destructuring

  useEffect(() => {
    if (!user) {
      console.log("User is not logged in");
    } else {
      console.log("User data:", user);
    }
  }, [user]);

  return <div>{user ? `Welcome, ${user.name}` : "Please log in."}</div>;
};

export default MyComponent;

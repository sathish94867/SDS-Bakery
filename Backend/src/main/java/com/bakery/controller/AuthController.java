package com.bakery.controller;

import com.bakery.model.Admin;
import com.bakery.model.User;
import com.bakery.repository.AdminRepository;
import com.bakery.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000") // Allow React frontend
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AdminRepository adminRepository;

    // ✅ User Registration
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()) != null) {
            return ResponseEntity.badRequest().body("Email already registered!");
        }

        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully!");
    }

    // ✅ Admin Registration (Use this to add admins)
    @PostMapping("/admin/register")
    public ResponseEntity<?> registerAdmin(@RequestBody Admin admin) {
        if (adminRepository.findByEmail(admin.getEmail()) != null) {
            return ResponseEntity.badRequest().body("Admin already exists!");
        }

        adminRepository.save(admin);
        return ResponseEntity.ok("Admin registered successfully!");
    }

    // ✅ User Login
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
        Optional<User> user = userRepository.findByEmail(loginRequest.getEmail());

        if (user.isEmpty() || !user.get().getPassword().equals(loginRequest.getPassword())) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        // Send user data
        Map<String, Object> response = new HashMap<>();
        response.put("id", user.get().getId());
        response.put("name", user.get().getName());
        response.put("email", user.get().getEmail());
        response.put("mobile", user.get().getMobile());
        response.put("role", "USER");

        return ResponseEntity.ok(response);
    }

    // ✅ Admin Login
    @PostMapping("/admin/login")
    public ResponseEntity<?> loginAdmin(@RequestBody Admin loginRequest) {
        Admin admin = adminRepository.findByEmail(loginRequest.getEmail());

        if (admin == null || !admin.getPassword().equals(loginRequest.getPassword())) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }

        // Send admin data
        Map<String, Object> response = new HashMap<>();
        response.put("id", admin.getId());
        response.put("name", admin.getName());
        response.put("email", admin.getEmail());
        response.put("role", "ADMIN");

        return ResponseEntity.ok(response);
    }
}

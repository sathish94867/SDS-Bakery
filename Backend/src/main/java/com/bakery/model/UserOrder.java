package com.bakery.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
public class UserOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;  // The user who placed the order

    private double total;  // Total amount for the order

    @Column(name = "status")
    private String status ;
    // Order status (e.g., Pending, Completed)

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    @JsonManagedReference
    private List<OrderItem> items;  // List of items in the order

    private String name;  // Shipping details
    private String address;
    private String phone;

    private LocalDateTime orderDate; // Date and time when the order was placed

    // Default constructor
    public UserOrder() {
        // You can set default status as Pending when creating an order
        this.status = "Pending";
    }

    // Constructor with parameters (if you want to easily create a new UserOrder with details)
    public UserOrder(String email, double total, String status, List<OrderItem> items, String name, String address, String phone) {
        this.email = email;
        this.total = total;
        this.status = status;
        this.items = items;
        this.name = name;
        this.address = address;
        this.phone = phone;
        this.orderDate = LocalDateTime.now(); // Set the order date to current date and time
    }

    @PrePersist
    public void prePersist() {
        if (this.orderDate == null) {
            this.orderDate = LocalDateTime.now();  // Set the order date when persisting
        }
        if (this.status == null) {
            this.status = "Pending"; // Set the default status as "Pending"
        }
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<OrderItem> getItems() {
        return items;
    }

    public void setItems(List<OrderItem> items) {
        this.items = items;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public LocalDateTime getOrderDate() {
        return orderDate;
    }

    public void setOrderDate(LocalDateTime orderDate) {
        this.orderDate = orderDate;
    }
}

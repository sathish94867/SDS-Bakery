package com.bakery.dto;

import com.bakery.model.UserOrder;
import com.bakery.model.OrderItem;
import java.util.List;
import java.util.stream.Collectors;

public class UserOrderDTO {
    private Long id;
    private String email;
    private double total;
    private List<OrderItemDTO> items;
    private String status;
    // No-args constructor (if needed)
    public UserOrderDTO() {
    }

    // New constructor to map from UserOrder
    public UserOrderDTO(UserOrder order) {
        this.id = order.getId();
        this.email = order.getEmail();
        this.total = order.getTotal();
        this.status = order.getStatus(); // ✅ Make sure this line is here
        // Convert OrderItem to OrderItemDTO
        this.items = order.getItems().stream()
                .map(item -> new OrderItemDTO(item.getProductId(), item.getName(),
                        item.getQty(), item.getPrice(), item.getImagePath()))
                .collect(Collectors.toList());
    }

    // Getters and setters...

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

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

    public List<OrderItemDTO> getItems() {
        return items;
    }

    public void setItems(List<OrderItemDTO> items) {
        this.items = items;
    }
}

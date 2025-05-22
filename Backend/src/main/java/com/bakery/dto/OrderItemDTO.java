package com.bakery.dto;

public class OrderItemDTO {
    private Long productId;
    private String name;
    private int qty;
    private double price;
    private String imagePath;

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    private String status;

    // No-args constructor
    public OrderItemDTO() {
    }

    // All-args constructor
    public OrderItemDTO(Long productId, String name, int qty, double price, String imagePath) {
        this.productId = productId;
        this.name = name;
        this.qty = qty;
        this.price = price;
        this.imagePath = imagePath;
    }

    // Getters and setters...

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getQty() {
        return qty;
    }

    public void setQty(int qty) {
        this.qty = qty;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }
}

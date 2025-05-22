package com.bakery.dto;

import java.util.List;

public class CartSaveRequest {
    private String email;
    private List<CartItemDTO> items;

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public List<CartItemDTO> getItems() {
        return items;
    }

    public void setItems(List<CartItemDTO> items) {
        this.items = items;
    }

}

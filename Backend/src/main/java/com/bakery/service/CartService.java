package com.bakery.service;

import com.bakery.dto.CartItemDTO;
import com.bakery.model.CartItem;
import com.bakery.model.Product;
import com.bakery.repository.CartItemRepository;
import com.bakery.repository.ProductRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CartService {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ProductRepository productRepository;

    @Transactional
    public void saveCart(String email, List<CartItemDTO> items) {
        // Clear existing cart items for the user
        cartItemRepository.deleteByUserEmail(email);

        for (CartItemDTO itemDTO : items) {
            Product product = productRepository.findById(itemDTO.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found: " + itemDTO.getProductId()));

            CartItem newItem = new CartItem();
            newItem.setUserEmail(email);
            newItem.setProduct(product);
            newItem.setQuantity(itemDTO.getQuantity());

            cartItemRepository.save(newItem);
        }
    }


    // Clear cart
    @Transactional
    public void clearCart(String email) {
        cartItemRepository.deleteByUserEmail(email);
    }

    // ✅ Add a product to the cart
    @Transactional
    public boolean addToCart(String email, CartItemDTO cartItemDTO) {
        // Check if the product exists
        Product product = productRepository.findById(cartItemDTO.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found: " + cartItemDTO.getProductId()));

        // Check if the product is already in the user's cart
        CartItem existingItem = cartItemRepository.findByUserEmailAndProductId(email, cartItemDTO.getProductId());

        if (existingItem != null) {
            // If product is already in the cart, update the quantity
            existingItem.setQuantity(existingItem.getQuantity() + cartItemDTO.getQuantity());
            cartItemRepository.save(existingItem);
        } else {
            // If product is not in the cart, create a new cart item
            CartItem newItem = new CartItem();
            newItem.setUserEmail(email);
            newItem.setProduct(product);
            newItem.setQuantity(cartItemDTO.getQuantity());

            cartItemRepository.save(newItem);
        }

        return true; // Return true if the product was successfully added/updated
    }
    public List<CartItemDTO> getCartByEmail(String email) {
        List<CartItem> cartItems = cartItemRepository.findByUserEmail(email); // Fetch from database
        if (cartItems.isEmpty()) {
            return new ArrayList<>(); // If no items are found, return an empty list
        }

        return cartItems.stream().map(cartItem -> {
            CartItemDTO dto = new CartItemDTO();
            dto.setProductId(cartItem.getProduct().getId());
            dto.setProductName(cartItem.getProduct().getName()); // Include product name
            dto.setImagePath(cartItem.getProduct().getImagePath()); // Include image path
            dto.setPrice(cartItem.getProduct().getPrice()); // Include product price
            dto.setQuantity(cartItem.getQuantity());
            dto.setUserEmail(cartItem.getUserEmail());
            return dto;
        }).collect(Collectors.toList());
    }
    @Transactional
    public void removeItemFromCart(String userEmail, Long productId) {
        cartItemRepository.deleteByUserEmailAndProductId(userEmail, productId);
    }
    @Transactional
    public void updateCartItem(String email, Long productId, int quantity) {
        CartItem cartItem = cartItemRepository.findByUserEmailAndProductId(email, productId);
        if (cartItem != null) {
            cartItem.setQuantity(quantity);
            cartItemRepository.save(cartItem);
        } else {
            throw new RuntimeException("Cart item not found");
        }
    }









}
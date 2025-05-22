package com.bakery.controller;

import com.bakery.dto.CartItemDTO;
import com.bakery.dto.CartSaveRequest;
import com.bakery.model.CartItem;
import com.bakery.repository.CartItemRepository;
import com.bakery.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:3000") // Adjust if needed
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private CartItemRepository cartItemRepository;

    // ✅ Save full cart to backend
    @PostMapping("/save")
    public String saveCart(@RequestBody CartSaveRequest request) {
        cartService.saveCart(request.getEmail(), request.getItems());
        return "Cart saved successfully!";
    }

    // ✅ Get cart by user email
    @GetMapping("/user")
    public ResponseEntity<List<CartItemDTO>> getCartByUser(@RequestParam String email) {
        List<CartItemDTO> cart = cartService.getCartByEmail(email);
        if (cart.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NO_CONTENT).body(new ArrayList<>()); // Empty cart
        }
        return ResponseEntity.ok(cart); // Return cart data
    }

    // ✅ Clear cart by email
    @DeleteMapping("/clear")
    public String clearCart(@RequestParam String email) {
        cartService.clearCart(email);
        return "Cart cleared successfully!";
    }

    // ✅ Add a product to the cart
    @PostMapping("/add/{email}")
    public ResponseEntity<String> addToCart(@PathVariable String email, @RequestBody CartItemDTO cartItemDTO) {
        // Call CartService to add product to the cart
        boolean isAdded = cartService.addToCart(email, cartItemDTO);

        if (isAdded) {
            return ResponseEntity.ok("Product added to cart.");
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Failed to add product to cart.");
        }
    }

    @PutMapping("/update")
    public String updateCartItem(@RequestBody CartItemDTO cartItemDTO) {
        cartService.updateCartItem(cartItemDTO.getUserEmail(), cartItemDTO.getProductId(), cartItemDTO.getQuantity());
        return "Cart item updated successfully!";
    }
    @DeleteMapping("/remove")
    public ResponseEntity<String> removeItemFromCart(@RequestBody Map<String, Object> payload) {
        String email = (String) payload.get("userEmail");
        Long productId = ((Number) payload.get("productId")).longValue();

        if (email == null || productId == null) {
            return ResponseEntity.badRequest().body("Email and productId are required.");
        }

        cartService.removeItemFromCart(email, productId);
        return ResponseEntity.ok("Item removed from cart.");
    }

}
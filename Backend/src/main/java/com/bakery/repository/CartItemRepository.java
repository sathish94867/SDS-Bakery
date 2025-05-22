package com.bakery.repository;

import com.bakery.model.CartItem;
import com.bakery.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    // Find cart items by user email
    List<CartItem> findByUserEmail(String email);

    // Delete cart items by user email
    void deleteByUserEmail(String email);

    // Find cart item by user email and product ID (custom method)
    CartItem findByUserEmailAndProductId(String email, Long productId);
    void deleteByUserEmailAndProductId(String userEmail, Long productId);



}
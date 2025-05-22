package com.bakery.repository;

import com.bakery.model.UserOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface UserOrderRepository extends JpaRepository<UserOrder, Long> {
    List<UserOrder> findByEmail(String email);

    // Fetch order by order ID
    UserOrder findByIdAndEmail(Long id, String email);

    @Query("SELECT i.productId, i.name, i.imagePath, SUM(i.qty) as totalQty " +
            "FROM OrderItem i GROUP BY i.productId, i.name, i.imagePath " +
            "ORDER BY totalQty DESC")
    List<Object[]> findBestSellingProductsFromUserOrders();



    @Query("SELECT oi.productId, COUNT(oi.id) FROM OrderItem oi GROUP BY oi.productId")
    List<Object[]> findUserBestSellers();

}


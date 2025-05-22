package com.bakery.repository;

import com.bakery.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;


import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // Custom query for best-selling products
    @Query("SELECT o.product.name, SUM(o.quantity) as totalSold, o.product.imagePath " +
            "FROM Order o GROUP BY o.product.name, o.product.imagePath " +
            "ORDER BY totalSold DESC")
    List<Object[]> findBestSellingProducts();


    // Dashboard total revenue


    // Dashboard total completed orders
    @Query("SELECT COUNT(o) FROM Order o WHERE o.status = 'Completed'")
    Long getTotalCompletedOrders();

    // Separate best-seller summary
    @Query("SELECT o.product.name, SUM(o.quantity) FROM Order o GROUP BY o.product.name ORDER BY SUM(o.quantity) DESC")
    List<Object[]> getBestSellingProductStats();





    @Query("SELECT SUM(o.quantity * o.product.price) FROM Order o WHERE o.status = 'Completed'")
    Double getTotalRevenue();

    @Query("SELECT COUNT(o) FROM Order o WHERE o.status = 'Completed'")
    Long getCompletedOrdersCount();

    @Query("SELECT COUNT(o) FROM Order o WHERE o.status != 'Completed'")
    Long getPendingOrdersCount();

    @Query("SELECT o.product.name, SUM(o.quantity) as totalSold " +
            "FROM Order o WHERE o.status = 'Completed' " +
            "GROUP BY o.product.name ORDER BY totalSold DESC")
    List<Object[]> getBestSellingProducts();

    // Counts by status (e.g., Completed, Pending)
    @Query("SELECT COUNT(o) FROM Order o WHERE o.status = :status")
    long countByStatus(@Param("status") String status);

    // Sums the total revenue where status is Completed
    @Query("SELECT SUM(o.quantity * o.product.price) FROM Order o WHERE o.status = :status")
    Double sumTotalByStatus(@Param("status") String status);



}

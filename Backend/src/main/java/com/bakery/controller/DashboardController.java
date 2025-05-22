package com.bakery.controller;

import com.bakery.repository.OrderRepository;
import com.bakery.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin("*")
public class DashboardController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    // ✅ 1. Dashboard Stats
    @GetMapping("/stats")
    public Map<String, Object> getDashboardStats() {
        long totalOrders = orderRepository.count();
        double totalRevenue = Optional.ofNullable(orderRepository.getTotalRevenue()).orElse(0.0);
        long totalProducts = productRepository.count();
        long totalCompletedOrders = Optional.ofNullable(orderRepository.getTotalCompletedOrders()).orElse(0L);

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalOrders", totalOrders);
        stats.put("totalRevenue", totalRevenue);
        stats.put("totalProducts", totalProducts);
        stats.put("totalCompletedOrders", totalCompletedOrders);

        return stats;
    }

    // ✅ 2. Best-Selling Products
    @GetMapping("/best-selling")
    public List<Map<String, Object>> getBestSellingProducts() {
        List<Object[]> results = orderRepository.getBestSellingProducts(); // This must be defined in repo
        List<Map<String, Object>> bestSellingProducts = new ArrayList<>();

        for (Object[] row : results) {
            Map<String, Object> product = new HashMap<>();
            product.put("name", row[0]);
            product.put("quantitySold", row[1]);
            bestSellingProducts.add(product);
        }

        return bestSellingProducts;
    }

}

package com.bakery.controller;

import com.bakery.model.Order;
import com.bakery.model.Product;
import com.bakery.repository.OrderRepository;
import com.bakery.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin("*")
public class ReportController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    // ✅ Get Sales Report (Total Sales, Revenue, Best-Selling Products)
    @GetMapping("/sales")
    public Map<String, Object> getSalesReport() {
        double totalRevenue = Optional.ofNullable(orderRepository.getTotalRevenue()).orElse(0.0);
        long completedOrders = Optional.ofNullable(orderRepository.getCompletedOrdersCount()).orElse(0L);
        long pendingOrders = Optional.ofNullable(orderRepository.getPendingOrdersCount()).orElse(0L);

        List<Object[]> bestSellingProducts = orderRepository.getBestSellingProducts();
        List<Map<String, Object>> bestSellers = new ArrayList<>();

        for (Object[] row : bestSellingProducts) {
            Map<String, Object> product = new HashMap<>();
            product.put("name", row[0]);
            product.put("quantitySold", row[1]);
            bestSellers.add(product);
        }

        Map<String, Object> report = new HashMap<>();
        report.put("totalRevenue", totalRevenue);
        report.put("completedOrders", completedOrders);
        report.put("pendingOrders", pendingOrders);
        report.put("bestSellingProducts", bestSellers);

        return report;
    }

    // ✅ Get Order Report (List of Orders)
    @GetMapping("/orders")
    public List<Map<String, Object>> getOrderReport() {
        List<Order> orders = orderRepository.findAll();
        List<Map<String, Object>> orderList = new ArrayList<>();

        for (Order order : orders) {
            Map<String, Object> orderData = new HashMap<>();
            orderData.put("id", order.getId());
            orderData.put("productName", order.getProduct().getName());
            orderData.put("quantity", order.getQuantity());
            orderData.put("status", order.getStatus());
            orderData.put("pricePerItem", order.getProduct().getPrice());
            orderData.put("totalPrice", order.getQuantity() * order.getProduct().getPrice());
            orderList.add(orderData);
        }

        return orderList;
    }

    // ✅ Get Low-Stock Products Report

}

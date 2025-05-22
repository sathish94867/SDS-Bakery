package com.bakery.controller;

import com.bakery.dto.UserOrderDTO;
import com.bakery.model.Order;
import com.bakery.repository.OrderRepository;
import com.bakery.service.OrderService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000") // Allow React frontend
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderService orderService;



    @PutMapping("/{orderId}/update-status")
    public ResponseEntity<String> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status
    ) {
        orderService.updateOrderStatus(orderId, status);
        return ResponseEntity.ok("Order status updated to: " + status);
    }






    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        if (!orderService.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        orderService.deleteOrder(id);
        return ResponseEntity.noContent().build();
    }




    // Endpoint to get a specific order by ID
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Optional<Order> order = orderRepository.findById(id);
        return order.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @GetMapping("/user/{email}")
    public List<UserOrderDTO> getOrdersByEmail(@PathVariable String email) {
        return orderService.getOrdersByEmail(email);
    }

    @GetMapping("/admin-all")
    public List<UserOrderDTO> getAllUserOrders() {
        return orderService.getAllOrders();
    }
}

package com.bakery.controller;

import com.bakery.dto.OrderItemDTO;
import com.bakery.dto.OrderRequestDTO;
import com.bakery.dto.UserOrderDTO;
import com.bakery.model.OrderItem;
import com.bakery.model.UserOrder;
import com.bakery.repository.UserOrderRepository;
import com.bakery.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class UserOrderController {

    @Autowired
    private UserOrderRepository userOrderRepo;

    @Autowired
    private OrderService orderService;

    @PostMapping("/place")
    public ResponseEntity<?> placeOrder(@RequestBody OrderRequestDTO request) {
        try {
            UserOrder order = new UserOrder();
            order.setEmail(request.getEmail());
            order.setTotal(request.getTotal());
            order.setStatus("pending");

            List<OrderItem> items = new ArrayList<>();
            for (OrderItemDTO itemDTO : request.getItems()) {
                OrderItem item = new OrderItem();
                item.setProductId(itemDTO.getProductId());
                item.setName(itemDTO.getName());
                item.setQty(itemDTO.getQty());
                item.setPrice(itemDTO.getPrice());
                item.setImagePath(itemDTO.getImagePath());
                item.setOrder(order);
                items.add(item);
            }

            order.setItems(items);
            userOrderRepo.save(order);

            return ResponseEntity.ok("Order placed successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error placing order: " + e.getMessage());
        }
    }

    // Endpoint to get all orders for a user
    @GetMapping("/user-orders/{email}")
    public ResponseEntity<List<UserOrderDTO>> getOrdersByEmail(@PathVariable String email) {
        List<UserOrderDTO> orders = orderService.getOrdersByEmail(email);
        if (orders.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
        return ResponseEntity.ok(orders);
    }

    // Get specific order item details by orderId and productId
    @GetMapping("/{orderId}/{productId}")
    public ResponseEntity<OrderItemDTO> getOrderDetails(@PathVariable Long orderId, @PathVariable Long productId) {
        OrderItemDTO orderItem = orderService.getOrderItemDetails(orderId, productId);
        if (orderItem == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
        return ResponseEntity.ok(orderItem);
    }

    // Get a specific order by ID for a user
    @GetMapping("/user-order/{id}")
    public ResponseEntity<UserOrder> getOrderById(@PathVariable Long id, @RequestParam String email) {
        UserOrder order = orderService.getOrderById(id, email);
        if (order == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
        return ResponseEntity.ok(order);
    }

    // Update User Order Status
    @PutMapping("/user-order/{id}/update-status")
    public ResponseEntity<String> updateUserOrderStatus(@PathVariable Long id, @RequestParam String status) {
        try {
            Optional<UserOrder> optionalOrder = userOrderRepo.findById(id);
            if (optionalOrder.isPresent()) {
                UserOrder order = optionalOrder.get();
                order.setStatus(status);  // Ensure this field exists in UserOrder entity!
                userOrderRepo.save(order);
                return ResponseEntity.ok("User order status updated to: " + status);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User order not found");
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error updating order status: " + e.getMessage());
        }
    }
}

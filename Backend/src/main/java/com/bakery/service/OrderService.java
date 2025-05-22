package com.bakery.service;

import com.bakery.dto.OrderItemDTO;
import com.bakery.dto.UserOrderDTO;
import com.bakery.model.Order;
import com.bakery.model.OrderItem;
import com.bakery.model.UserOrder;
import com.bakery.repository.OrderItemRepository;
import com.bakery.repository.OrderRepository;
import com.bakery.repository.UserOrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class OrderService {

    @Autowired
    private UserOrderRepository userOrderRepository;


    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private OrderRepository orderRepository;

    // Get all orders by user email

    // Get a specific order by order ID and user email
    public UserOrder getOrderById(Long id, String email) {
        return userOrderRepository.findByIdAndEmail(id, email);
    }
    public OrderItemDTO getOrderItemDetails(Long orderId, Long productId) {
        OrderItem orderItem = orderItemRepository.findByOrderIdAndProductId(orderId, productId);

        if (orderItem == null) return null;

        OrderItemDTO dto = new OrderItemDTO();
        dto.setProductId(orderItem.getProductId());
        dto.setName(orderItem.getName());
        dto.setQty(orderItem.getQty());
        dto.setPrice(orderItem.getPrice());
        dto.setImagePath(orderItem.getImagePath());

        return dto;
    }

    public List<UserOrderDTO> getOrdersByEmail(String email) {
        List<UserOrder> orders = userOrderRepository.findByEmail(email);

        return orders.stream()
                .map(UserOrderDTO::new) // Make sure constructor exists
                .collect(Collectors.toList());
    }
    public List<UserOrderDTO> getAllOrders() {
        List<UserOrder> orders = userOrderRepository.findAll();  // Make sure you autowire UserOrderRepository
        List<UserOrderDTO> dtoList = new ArrayList<>();

        for (UserOrder order : orders) {
            UserOrderDTO dto = new UserOrderDTO(order);  // You should have a constructor like new UserOrderDTO(UserOrder order)
            dtoList.add(dto);
        }

        return dtoList;
    }

// delete
    public boolean existsById(Long id) {
        return orderRepository.existsById(id);
    }

    // ✅ Delete the order by ID
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }

public void saveUserOrder(UserOrder userOrder) {
    userOrderRepository.save(userOrder);
}

    public void updateOrderStatus(Long orderId, String status) {
        Optional<UserOrder> optionalOrder = userOrderRepository.findById(orderId);
        if (optionalOrder.isPresent()) {
            UserOrder order = optionalOrder.get();
            order.setStatus(status);

            // Optional: update status in each item (if needed)
            if (order.getItems() != null) {
                for (OrderItem item : order.getItems()) {
                    item.setStatus(status);  // you must have status field in OrderItem
                }
            }

            userOrderRepository.save(order);
        }
    }
}















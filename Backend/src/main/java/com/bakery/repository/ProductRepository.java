package com.bakery.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.bakery.model.Product;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {


}

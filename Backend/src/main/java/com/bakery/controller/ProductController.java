package com.bakery.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.bakery.model.Product;
import com.bakery.repository.ProductRepository;
import com.bakery.service.FileUploadService;
import java.util.Optional;  // ✅ Import this!
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {
    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private FileUploadService fileUploadService;

    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }


    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(product -> ResponseEntity.ok().body(product))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }




    @PostMapping(consumes = {"multipart/form-data"})
    public Product createProduct(
            @RequestParam("name") String name,
            @RequestParam("price") Double price,
            @RequestParam("description") String description,
            @RequestParam("qty") String qty,
            @RequestParam("category") String category,

            @RequestParam("image") MultipartFile image) throws IOException {

        String imagePath = fileUploadService.saveFile(image);
        Product product = new Product();
        product.setName(name);
        product.setPrice(price);
        product.setDescription(description);
        product.setQty(qty);
        product.setCategory(category);
        product.setImagePath(imagePath);

        return productRepository.save(product);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productRepository.deleteById(id);
    }
    // ✅ Update Product (with image upload)
    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"}, produces = {"application/json"})
    public Product updateProduct(
            @PathVariable Long id,
            @RequestParam("name") String name,
            @RequestParam("price") Double price,
            @RequestParam("description") String description,
            @RequestParam("qty") String qty,
            @RequestParam("category") String category,
            @RequestParam(value = "image", required = false) MultipartFile image) throws IOException {

        // Find existing product
        Optional<Product> optionalProduct = productRepository.findById(id);
        if (!optionalProduct.isPresent()) {
            throw new RuntimeException("Product not found with id: " + id);
        }

        Product product = optionalProduct.get();
        product.setName(name);
        product.setPrice(price);
        product.setDescription(description);
        product.setCategory(category);
        product.setQty(qty);

        // If a new image is uploaded, replace the old image
        if (image != null && !image.isEmpty()) {
            String imagePath = fileUploadService.saveFile(image);
            product.setImagePath(imagePath);
        }

        return productRepository.save(product);
    }


}

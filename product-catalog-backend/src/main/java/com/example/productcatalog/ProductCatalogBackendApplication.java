package com.example.productcatalog;

import com.example.productcatalog.model.Product;
import com.example.productcatalog.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.math.BigDecimal;

@SpringBootApplication
public class ProductCatalogBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(ProductCatalogBackendApplication.class, args);
    }

    // Seed initial mock data into H2 database on application startup
    @Bean
    public CommandLineRunner initData(ProductRepository repository) {
        return args -> {
            repository.save(new Product(null, "Laptop", "SKU-001", new BigDecimal("1200.00"), 10, "Electronics"));
            repository.save(new Product(null, "Wireless Mouse", "SKU-002", new BigDecimal("25.00"), 4, "Accessories"));
            repository.save(new Product(null, "Mechanical Keyboard", "SKU-003", new BigDecimal("85.00"), 20, "Accessories"));
        };
    }
}

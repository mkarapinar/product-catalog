package com.example.productcatalog.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
@Data // Lombok: Getter, Setter, toString, equals, hashCode metotlarını otomatik oluşturur
@NoArgsConstructor // Lombok: Parametresiz yapıcı metot (Constructor) oluşturur
@AllArgsConstructor // Lombok: Tüm parametreleri içeren yapıcı metot oluşturur
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; //

    @Column(nullable = false)
    private String name; // Ürün Adı

    @Column(nullable = false, unique = true)
    private String sku; // Stok Kodu

    @Column(nullable = false)
    private BigDecimal price; // Fiyat

    @Column(nullable = false)
    private Integer stockQuantity; // Stok Miktarı

    @Column(nullable = false)
    private String category; // Kategori
}
package com.kursach.electronic_catalog_backend.config;

import com.kursach.electronic_catalog_backend.model.Category;
import com.kursach.electronic_catalog_backend.model.Product;
import com.kursach.electronic_catalog_backend.model.User;
import com.kursach.electronic_catalog_backend.repository.CategoryRepository;
import com.kursach.electronic_catalog_backend.repository.ProductRepository;
import com.kursach.electronic_catalog_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create admin user
        if (userRepository.findByUsername("admin").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            userRepository.save(admin);
            System.out.println("Admin user created: username=admin, password=admin123");
        }

        // Create sample categories
        if (categoryRepository.count() == 0) {
            Category electronics = new Category("Електроніка");
            categoryRepository.save(electronics);

            Category phones = new Category("Смартфони");
            phones.setParent(electronics);
            categoryRepository.save(phones);

            Category laptops = new Category("Ноутбуки");
            laptops.setParent(electronics);
            categoryRepository.save(laptops);

            Category clothing = new Category("Одяг");
            categoryRepository.save(clothing);

            Category mensClothing = new Category("Чоловічий одяг");
            mensClothing.setParent(clothing);
            categoryRepository.save(mensClothing);

            Category womensClothing = new Category("Жіночий одяг");
            womensClothing.setParent(clothing);
            categoryRepository.save(womensClothing);

            System.out.println("Sample categories created");

            // Create sample products
            Product product1 = new Product();
            product1.setName("iPhone 15 Pro");
            product1.setDescription("Новий iPhone 15 Pro з процесором A17 Pro");
            product1.setPrice(new BigDecimal("45999.00"));
            product1.setImageUrl("https://via.placeholder.com/300x300?text=iPhone+15+Pro");
            product1.setCategory(phones);
            productRepository.save(product1);

            Product product2 = new Product();
            product2.setName("Samsung Galaxy S24");
            product2.setDescription("Флагманський смартфон Samsung з AI функціями");
            product2.setPrice(new BigDecimal("38999.00"));
            product2.setImageUrl("https://via.placeholder.com/300x300?text=Galaxy+S24");
            product2.setCategory(phones);
            productRepository.save(product2);

            Product product3 = new Product();
            product3.setName("MacBook Pro 16");
            product3.setDescription("Потужний ноутбук для професіоналів з чіпом M3 Pro");
            product3.setPrice(new BigDecimal("89999.00"));
            product3.setImageUrl("https://via.placeholder.com/300x300?text=MacBook+Pro");
            product3.setCategory(laptops);
            productRepository.save(product3);

            Product product4 = new Product();
            product4.setName("Dell XPS 15");
            product4.setDescription("Преміум ноутбук з OLED дисплеєм");
            product4.setPrice(new BigDecimal("65999.00"));
            product4.setImageUrl("https://via.placeholder.com/300x300?text=Dell+XPS");
            product4.setCategory(laptops);
            productRepository.save(product4);

            Product product5 = new Product();
            product5.setName("Чоловіча сорочка");
            product5.setDescription("Класична чоловіча сорочка з бавовни");
            product5.setPrice(new BigDecimal("1299.00"));
            product5.setImageUrl("https://via.placeholder.com/300x300?text=Shirt");
            product5.setCategory(mensClothing);
            productRepository.save(product5);

            Product product6 = new Product();
            product6.setName("Жіноча сукня");
            product6.setDescription("Елегантна вечірня сукня");
            product6.setPrice(new BigDecimal("2499.00"));
            product6.setImageUrl("https://via.placeholder.com/300x300?text=Dress");
            product6.setCategory(womensClothing);
            productRepository.save(product6);

            System.out.println("Sample products created");
        }
    }
}

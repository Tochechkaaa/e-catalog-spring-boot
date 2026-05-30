package com.kursach.electronic_catalog_backend.controller;

import com.kursach.electronic_catalog_backend.dto.CategoryDTO;
import com.kursach.electronic_catalog_backend.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @GetMapping
    public ResponseEntity<List<CategoryDTO>> getAllCategories() {
        List<CategoryDTO> categories = categoryService.getAllCategoriesHierarchical();
        return ResponseEntity.ok(categories);
    }

    @GetMapping("/flat")
    public ResponseEntity<List<CategoryDTO>> getAllCategoriesFlat() {
        List<CategoryDTO> categories = categoryService.getAllCategoriesFlat();
        return ResponseEntity.ok(categories);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CategoryDTO> getCategoryById(@PathVariable Long id) {
        CategoryDTO category = categoryService.getCategoryById(id);
        return ResponseEntity.ok(category);
    }
}

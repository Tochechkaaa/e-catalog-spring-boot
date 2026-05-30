package com.kursach.electronic_catalog_backend.service;

import com.kursach.electronic_catalog_backend.dto.CategoryDTO;
import com.kursach.electronic_catalog_backend.model.Category;
import com.kursach.electronic_catalog_backend.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    public List<CategoryDTO> getAllCategoriesHierarchical() {
        List<Category> rootCategories = categoryRepository.findByParentIsNull();
        return rootCategories.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<CategoryDTO> getAllCategoriesFlat() {
        List<Category> allCategories = categoryRepository.findAll();
        return allCategories.stream()
                .map(cat -> new CategoryDTO(cat.getId(), cat.getName(),
                        cat.getParent() != null ? cat.getParent().getId() : null))
                .collect(Collectors.toList());
    }

    public CategoryDTO getCategoryById(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
        return convertToDTO(category);
    }

    @Transactional
    public CategoryDTO createCategory(CategoryDTO categoryDTO) {
        Category category = new Category();
        category.setName(categoryDTO.getName());

        if (categoryDTO.getParentId() != null) {
            Category parent = categoryRepository.findById(categoryDTO.getParentId())
                    .orElseThrow(() -> new RuntimeException("Parent category not found"));
            category.setParent(parent);
        }

        Category saved = categoryRepository.save(category);
        return new CategoryDTO(saved.getId(), saved.getName(),
                saved.getParent() != null ? saved.getParent().getId() : null);
    }

    @Transactional
    public CategoryDTO updateCategory(Long id, CategoryDTO categoryDTO) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));

        category.setName(categoryDTO.getName());

        if (categoryDTO.getParentId() != null) {
            Category parent = categoryRepository.findById(categoryDTO.getParentId())
                    .orElseThrow(() -> new RuntimeException("Parent category not found"));
            category.setParent(parent);
        } else {
            category.setParent(null);
        }

        Category updated = categoryRepository.save(category);
        return new CategoryDTO(updated.getId(), updated.getName(),
                updated.getParent() != null ? updated.getParent().getId() : null);
    }

    @Transactional
    public void deleteCategory(Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new RuntimeException("Category not found with id: " + id);
        }
        categoryRepository.deleteById(id);
    }

    private CategoryDTO convertToDTO(Category category) {
        CategoryDTO dto = new CategoryDTO(category.getId(), category.getName(),
                category.getParent() != null ? category.getParent().getId() : null);

        List<CategoryDTO> childrenDTOs = category.getChildren().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
        dto.setChildren(childrenDTOs);

        return dto;
    }
}

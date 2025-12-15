package org.springframework.shopcatalogservice.services.implementations;

import lombok.RequiredArgsConstructor;
import org.springframework.shopcatalogservice.models.dtos.requests.CategoryRequest;
import org.springframework.shopcatalogservice.models.dtos.requests.CategoryUpdateRequest;
import org.springframework.shopcatalogservice.models.entities.app.Category;
import org.springframework.shopcatalogservice.repository.CategoryRepository;
import org.springframework.shopcatalogservice.services.interfaces.CategoryService;

import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;


import static org.springframework.shopcatalogservice.utilities.Utilities.verifyCategoryRequest;

@Service

@RequiredArgsConstructor

public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    @Override
    public Category addCategory(CategoryRequest request) {

        if(!verifyCategoryRequest(request)){

            throw new IllegalArgumentException("You should fill all required fields");
        }

        Category category = categoryRepository.findByName(request.name())
                .orElse(null);

        if(category != null)
            throw new IllegalArgumentException("A category with the same name already exists");

        return categoryRepository.save(
                Category.builder()
                        .name(request.name())
                        .description(request.description())
                        .build()
        );
    }

    @Override
    public Category updateCategory(UUID id, CategoryUpdateRequest request) {

        Category category = categoryRepository.findById(id).orElse(null);

        if(category == null){
            throw new NoSuchElementException("Category not found");
        }

        if(request.name() != null){
            category.setName(request.name());
        }

        if(request.description() != null){
            category.setDescription(request.description());
        }

        return categoryRepository.save(category);
    }

    @Override
    public Category getCategoryById(UUID id) {

        return categoryRepository.findById(id).orElseThrow(() -> new NoSuchElementException("Category not found"));
    }

    @Override
    public Category getCategoryByName(String name) {

        return categoryRepository.findByName(name).orElseThrow(() -> new NoSuchElementException("There's no category with that name"));
    }

    @Override
    public Set<Category> getCategoryByNames(Set<String> name) {
        return name.stream().map(this::getCategoryByName).collect(Collectors.toSet());
    }

    @Override
    public Set<Category> getAllCategories() {

        List<Category> categories = categoryRepository.findAll();

        return new HashSet<>(categories);
    }

    @Override
    public String deleteCategoryById(UUID id) {

        Category category = categoryRepository.findById(id).orElse(null);

        if(category == null){
            throw new NoSuchElementException("Category not found");
        }

        categoryRepository.delete(category);

        return "Category deleted !";
    }
}

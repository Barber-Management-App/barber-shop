package org.springframework.shopcatalogservice.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.shopcatalogservice.models.dtos.requests.CategoryRequest;
import org.springframework.shopcatalogservice.models.dtos.requests.CategoryUpdateRequest;
import org.springframework.shopcatalogservice.models.entities.app.Category;
import org.springframework.shopcatalogservice.services.interfaces.CategoryService;
import org.springframework.web.bind.annotation.*;

import java.util.Set;
import java.util.UUID;

@RestController
@RequestMapping(path = "api/v1/category")

@RequiredArgsConstructor

public class CategoryController {

    private final CategoryService categoryService;

    @PostMapping("/add-category")
    public ResponseEntity<Category> addCategory(@RequestBody CategoryRequest request) {

        Category category = categoryService.addCategory(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(category);

    }

    @PutMapping("/update-category/categoryId={categoryId}")
    public ResponseEntity<Category> updateCategory(@PathVariable("categoryId") UUID categoryId, @RequestBody CategoryUpdateRequest request) {

        Category category = categoryService.updateCategory(categoryId, request);

        return ResponseEntity.status(HttpStatus.OK)
                .body(category);
    }

    @DeleteMapping("delete-category/categoryId={categoryId}")
    public ResponseEntity<String> deleteCategory(@PathVariable("categoryId") UUID categoryId) {

        String response = categoryService.deleteCategoryById(categoryId);

        return ResponseEntity.status(HttpStatus.OK)
                .body(response);
    }

    @GetMapping("/get-by-id/categoryId={categoryId}")
    public ResponseEntity<Category> getCategoryById(@PathVariable("categoryId") UUID categoryId) {

        Category category = categoryService.getCategoryById(categoryId);

        return ResponseEntity.status(HttpStatus.OK)
                .body(category);

    }

    @GetMapping("/get/all")
    public ResponseEntity<Set<Category>> getAllCategories() {

        Set<Category> categories = categoryService.getAllCategories();

        return ResponseEntity.status(HttpStatus.OK)
                .body(categories);

    }

    @GetMapping("/get/by-name")
    public ResponseEntity<Category> getCategoryByName(@RequestParam("name") String name) {

        Category category = categoryService.getCategoryByName(name);
        return ResponseEntity.status(HttpStatus.OK)
                .body(category);
    }

    @GetMapping("/get/by-names")
    public ResponseEntity<Set<Category>> getCategoryByNames(@RequestBody Set<String> names) {

        Set<Category> category = categoryService.getCategoryByNames(names);
        return ResponseEntity.status(HttpStatus.OK)
                .body(category);
    }


}

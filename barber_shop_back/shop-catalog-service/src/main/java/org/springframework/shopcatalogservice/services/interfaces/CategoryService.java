package org.springframework.shopcatalogservice.services.interfaces;

import org.springframework.shopcatalogservice.models.dtos.requests.CategoryRequest;
import org.springframework.shopcatalogservice.models.dtos.requests.CategoryUpdateRequest;
import org.springframework.shopcatalogservice.models.entities.app.Category;

import java.util.Set;
import java.util.UUID;

public interface CategoryService {

    Category addCategory(CategoryRequest request);

    Category updateCategory(UUID id, CategoryUpdateRequest request);

    Category getCategoryById(UUID id);

    Category getCategoryByName(String name);

    Set<Category> getCategoryByNames(Set<String> name);

    Set<Category> getAllCategories();

    String deleteCategoryById(UUID id);

}

package org.springframework.shopcatalogservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.shopcatalogservice.models.entities.app.Category;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository

public interface CategoryRepository extends JpaRepository<Category, UUID> {

    Optional<Category> findByName(String name);

}

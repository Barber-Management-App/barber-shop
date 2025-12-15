package org.springframework.shopcatalogservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.shopcatalogservice.models.entities.metier.User;
import org.springframework.shopcatalogservice.models.enumerations.UserRole;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {

    Optional<User> findByEmail(String email);
    Optional<User> findByRole(UserRole role);
}

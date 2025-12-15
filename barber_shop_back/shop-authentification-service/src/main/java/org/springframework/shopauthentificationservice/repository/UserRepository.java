package org.springframework.shopauthentificationservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.shopauthentificationservice.models.entity.User;
import org.springframework.shopauthentificationservice.models.enumerations.UserRole;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {

    Optional<User> findByEmail(String email);

    Optional<User> findByPhoneNumber(String phoneNumber);

    Optional<User> findByRole(UserRole role);
}

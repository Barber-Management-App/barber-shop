package org.springframework.shopcatalogservice.configurations;

import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;


import org.springframework.shopcatalogservice.models.entities.metier.User;
import org.springframework.shopcatalogservice.models.enumerations.UserRole;
import org.springframework.shopcatalogservice.repository.UserRepository;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor

public class AdminInitializer {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    @PostConstruct
    public void createAdminIfNotExists(){
        if(userRepository.findByRole(UserRole.ADMIN).isEmpty()){

            User admin = User.builder()
                    .email("admin@barbershop.com")
                    .password(passwordEncoder.encode("ShouldChange123"))
                    .role(UserRole.ADMIN)
                    .phoneNumber("650428704")
                    .firstName("admin")
                    .lastName("admin")
                    .build();

            userRepository.save(admin);
        }
    }
}

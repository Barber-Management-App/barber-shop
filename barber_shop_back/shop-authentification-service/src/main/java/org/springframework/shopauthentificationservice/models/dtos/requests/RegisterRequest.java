package org.springframework.shopauthentificationservice.models.dtos.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Builder;
import org.springframework.shopauthentificationservice.models.enumerations.Gender;
import org.springframework.shopauthentificationservice.models.enumerations.UserRole;

@Builder

public record RegisterRequest(

        @Size(min = 3)
        String firstName,

        @Size(min = 3)
        String lastName,

        @Email(message = "You should enter a valid email")
        String email,

        @Size(min = 8)
        String password,

        @Size(min = 9, max = 9)
        String phoneNumber,

        @NotNull
        Gender gender
){}

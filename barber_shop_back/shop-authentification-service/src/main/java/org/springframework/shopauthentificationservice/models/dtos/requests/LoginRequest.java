package org.springframework.shopauthentificationservice.models.dtos.requests;

import jakarta.validation.constraints.Email;

public record LoginRequest (

        @Email(message = "You should enter a valid email")
        String email,

        String password) {

}

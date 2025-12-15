package org.springframework.shopauthenticationservice.model.dto.requests;

public record UserRequest(
        String firstName,
        String lastName,
        String email,
        String password) {}

package org.springframework.shopusermanagement.models.dtos.requests;


import org.springframework.shopusermanagement.models.enumerations.UserRole;

import java.util.Set;

public record StylistRequest(

        String firstName,

        String lastName,

        String email,

        String password,

        String phoneNumber,

        Set<String> specialitiesNames
) {}

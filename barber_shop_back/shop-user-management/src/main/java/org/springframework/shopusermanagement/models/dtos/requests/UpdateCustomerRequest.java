package org.springframework.shopusermanagement.models.dtos.requests;

import lombok.Builder;

@Builder

public record UpdateCustomerRequest(

        String firstName,

        String lastName,

        String password,

        String phoneNumber


) {
}

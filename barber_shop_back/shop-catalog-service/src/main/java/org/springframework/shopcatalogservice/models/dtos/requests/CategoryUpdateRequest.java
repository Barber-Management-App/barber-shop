package org.springframework.shopcatalogservice.models.dtos.requests;

import lombok.Builder;

@Builder

public record CategoryUpdateRequest(
        String name,
        String description
) {}

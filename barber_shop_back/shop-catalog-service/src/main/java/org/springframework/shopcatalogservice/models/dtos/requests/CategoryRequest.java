package org.springframework.shopcatalogservice.models.dtos.requests;

import lombok.Builder;

@Builder

public record CategoryRequest (
        String name,
        String description
){}

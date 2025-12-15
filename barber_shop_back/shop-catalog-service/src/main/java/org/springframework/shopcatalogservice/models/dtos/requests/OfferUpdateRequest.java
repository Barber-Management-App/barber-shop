package org.springframework.shopcatalogservice.models.dtos.requests;

public record OfferUpdateRequest(
        String name,
        String description,
        long duration
) {}

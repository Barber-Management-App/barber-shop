package org.springframework.shopcatalogservice.models.dtos.requests;

public record OfferRequest(
        String name,
        String description,
        String categoryName,
        long duration
) {}

package org.springframework.shopusermanagement.models.dtos.requests;

import org.springframework.shopusermanagement.models.entities.app.Offer;


import java.util.Set;

public record UpdateStylistRequest(

        String firstName,

        String lastName,

        String password,

        String phoneNumber,

        Set<Offer> specialities
) {}

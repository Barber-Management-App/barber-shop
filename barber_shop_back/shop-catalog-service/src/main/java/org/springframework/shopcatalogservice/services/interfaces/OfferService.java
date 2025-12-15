package org.springframework.shopcatalogservice.services.interfaces;

import org.springframework.shopcatalogservice.models.dtos.requests.OfferRequest;
import org.springframework.shopcatalogservice.models.dtos.requests.OfferUpdateRequest;
import org.springframework.shopcatalogservice.models.entities.app.Offer;

import java.util.Set;
import java.util.UUID;

public interface OfferService {

    Offer addOffer(OfferRequest request);

    Offer updateOffer(UUID id, OfferUpdateRequest request);

    String deleteOffer(UUID id);

    Offer getOfferById(UUID id);

    Set<Offer> getOfferByCategory(UUID categoryId);

    Set<Offer> getAllOffers();

    String setImage(String imageUrl);

    Offer getOfferByName(String name);

    Set<Offer> getOffersByNames(Set<String> names);

}

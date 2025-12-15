package org.springframework.shopusermanagement.services.interfaces;

import org.springframework.shopusermanagement.models.dtos.requests.StylistRequest;

import org.springframework.shopusermanagement.models.dtos.requests.UpdateCustomerRequest;
import org.springframework.shopusermanagement.models.dtos.requests.UpdateStylistRequest;
import org.springframework.shopusermanagement.models.entities.app.Offer;
import org.springframework.shopusermanagement.models.entities.metier.Customer;
import org.springframework.shopusermanagement.models.entities.metier.Stylist;
import org.springframework.shopusermanagement.models.entities.metier.User;


import java.util.Set;
import java.util.UUID;

public interface UserService {

    Stylist addStylist(StylistRequest stylistRequest, String token);

    Stylist updateStylist(UUID id, UpdateStylistRequest request);

    Customer updateCustomer(UUID id, UpdateCustomerRequest request);

    Set<User> getAllStylists();

    Set<Stylist> getStylistsByOffer(UUID offerId);

    Set<Offer> getOffersByStylist(UUID stylistId);

    String deleteUser(UUID stylistId);

    Set<Stylist>getAllCustomers();

    Stylist getStylistById(UUID stylistId);

    User getUserById(UUID userId);

    Stylist addSpecialityToStylist(UUID stylistId, UUID specialityId);


}

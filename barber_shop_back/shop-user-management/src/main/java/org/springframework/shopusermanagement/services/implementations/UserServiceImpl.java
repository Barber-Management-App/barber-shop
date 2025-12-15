package org.springframework.shopusermanagement.services.implementations;

import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.shopusermanagement.models.dtos.requests.StylistRequest;
import org.springframework.shopusermanagement.models.dtos.requests.UpdateCustomerRequest;
import org.springframework.shopusermanagement.models.dtos.requests.UpdateStylistRequest;
import org.springframework.shopusermanagement.models.entities.app.Offer;
import org.springframework.shopusermanagement.models.entities.metier.Customer;
import org.springframework.shopusermanagement.models.entities.metier.Stylist;
import org.springframework.shopusermanagement.models.entities.metier.User;
import org.springframework.shopusermanagement.models.enumerations.UserRole;
import org.springframework.shopusermanagement.repository.UserRepository;
import org.springframework.shopusermanagement.services.interfaces.UserService;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.HashSet;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

import static org.springframework.shopusermanagement.utilities.Utilities.verifyStylistRequest;

@Service
@RequiredArgsConstructor

public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final WebClient.Builder webClient;

    @Override
    public Stylist addStylist(StylistRequest request, String token) {

        if (!verifyStylistRequest(request)) {
            throw new IllegalArgumentException("Invalid request");
        }

        validateUniqueConstraints(request);

        var response = webClient.build().post()
                .uri("http://shop-catalog-service/api/v1/offer/get/by-names")
                .headers(h -> h.setBearerAuth(token))
                .contentType(MediaType.APPLICATION_JSON)
                .accept(MediaType.APPLICATION_JSON)
                .bodyValue(request.specialitiesNames())
                .retrieve()
                .bodyToFlux(Offer.class)
                .collectList()
                .block();

        Set<Offer> specialities = null;
        if (response != null) {
            specialities = new HashSet<>(response);
        }

        User user = Stylist.builder()
                .firstName(request.firstName())
                .lastName(request.lastName())
                .email(request.email())
                .password(request.password())
                .phoneNumber(request.phoneNumber())
                .role(UserRole.STYLIST)
                .specialities(specialities)
                .build();

        return (Stylist) userRepository.saveAndFlush(user);
    }

    @Override
    public Stylist updateStylist(UUID id, UpdateStylistRequest request) {
        return null;
    }

    @Override
    public Customer updateCustomer(UUID id, UpdateCustomerRequest request) {
        return null;
    }

    @Override
    public Set<User> getAllStylists() {
        return userRepository.findAll().stream().filter(u -> u.getRole() == UserRole.STYLIST).collect(Collectors.toSet());
    }

    @Override
    public Set<Stylist> getStylistsByOffer(UUID offerId) {
        return Set.of();
    }

    @Override
    public Set<Offer> getOffersByStylist(UUID stylistId) {
        return Set.of();
    }

    @Override
    public String deleteUser(UUID stylistId) {
        return "";
    }

    @Override
    public Set<Stylist> getAllCustomers() {
        return Set.of();
    }

    @Override
    public Stylist getStylistById(UUID stylistId) {
        return null;
    }

    @Override
    public User getUserById(UUID userId) {
        return null;
    }

    @Override
    public Stylist addSpecialityToStylist(UUID stylistId, UUID specialityId) {
        return null;
    }

    private void validateUniqueConstraints(StylistRequest request) {

        if (userRepository.findByEmail(request.email()).isPresent()) {
            throw new IllegalArgumentException("Email already exists");
        }

        if (userRepository.findByPhoneNumber(request.phoneNumber()).isPresent()) {
            throw new IllegalArgumentException("Phone number already exists");
        }

    }
}

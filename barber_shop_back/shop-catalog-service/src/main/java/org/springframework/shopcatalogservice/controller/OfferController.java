package org.springframework.shopcatalogservice.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.shopcatalogservice.models.dtos.requests.OfferRequest;
import org.springframework.shopcatalogservice.models.dtos.requests.OfferUpdateRequest;
import org.springframework.shopcatalogservice.models.entities.app.Offer;
import org.springframework.shopcatalogservice.services.interfaces.OfferService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;
import java.util.UUID;

@RestController
@RequestMapping(path = "api/v1/offer")

@RequiredArgsConstructor

public class OfferController {

    private final OfferService offerService;

    @PostMapping("/add-offer")
    public ResponseEntity<Offer> addOffer(@RequestBody OfferRequest request) {

        Offer offer = offerService.addOffer(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(offer);
    }

    @PutMapping("/update-offer/offerId={offerId}")
    public ResponseEntity<Offer> updateOffer(@PathVariable("offerId") UUID offerId, @RequestBody OfferUpdateRequest request) {

        Offer offer = offerService.updateOffer(offerId, request);

        return ResponseEntity.status(HttpStatus.OK)
        .body(offer);
    }

    @DeleteMapping("/delete-offer/offerId={offerId}")
    public ResponseEntity<String> deleteOffer(@PathVariable("offerId") UUID offerId) {

        String response = offerService.deleteOffer(offerId);

        return ResponseEntity.status(HttpStatus.OK)
                .body(response);
    }

    @GetMapping("/get-by-id/offerId={offerId}")
    public ResponseEntity<Offer> getById(@PathVariable("offerId") UUID offerId) {

        Offer offer = offerService.getOfferById(offerId);

        return ResponseEntity.status(HttpStatus.OK)
                .body(offer);

    }

    @GetMapping("/get/all")
    public ResponseEntity<Set<Offer>> getAllOffers() {

        Set<Offer> offers = offerService.getAllOffers();
        return  ResponseEntity.status(HttpStatus.OK)
                .body(offers);
    }

    @PostMapping(
            value = "/get/by-names",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<Offer>> getOfferByNames(@RequestBody Set<String> names) {

        List<Offer> offers = offerService.getOffersByNames(names).stream().toList();
        return ResponseEntity.status(HttpStatus.OK)
                .body(offers);
    }

    @GetMapping("/get/by-category/categoryId={categoryId}")
    public ResponseEntity<Set<Offer>> getOffersByCategory(@PathVariable("categoryId") UUID categoryId) {

        Set<Offer> offers = offerService.getOfferByCategory(categoryId);

        return  ResponseEntity.status(HttpStatus.OK)
                .body(offers);

    }

}

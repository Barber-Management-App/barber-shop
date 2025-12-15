package org.springframework.shopcatalogservice.services.implementations;

import lombok.RequiredArgsConstructor;
import org.springframework.shopcatalogservice.models.dtos.requests.OfferRequest;
import org.springframework.shopcatalogservice.models.dtos.requests.OfferUpdateRequest;
import org.springframework.shopcatalogservice.models.entities.app.Category;
import org.springframework.shopcatalogservice.models.entities.app.Offer;
import org.springframework.shopcatalogservice.repository.CategoryRepository;
import org.springframework.shopcatalogservice.repository.OfferRepository;
import org.springframework.shopcatalogservice.services.interfaces.OfferService;
import org.springframework.stereotype.Service;


import java.util.*;
import java.util.stream.Collectors;


import static org.springframework.shopcatalogservice.utilities.Utilities.verifyOfferRequest;

@Service
@RequiredArgsConstructor

public class OfferServiceImpl implements OfferService {

    private final OfferRepository offerRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public Offer addOffer(OfferRequest request) {

        if(!verifyOfferRequest(request)){
            throw new IllegalArgumentException("You should fill all the required fields");
        }

        Offer offer = offerRepository.findByName(request.name()).orElse(null);

        if(offer != null){

            throw new IllegalArgumentException("There's already a service with that name");

        }

        Offer newOffer = offerRepository.saveAndFlush(Offer.builder()
                .name(request.name())
                .description(request.description())
                        .duration(request.duration())
                .build());

        Category category = categoryRepository.findByName(request.categoryName()).orElseThrow(()-> new IllegalArgumentException("Category not found"));

        category.addOffer(newOffer);
        categoryRepository.saveAndFlush(category);

        return newOffer;
    }

    @Override
    public Offer updateOffer(UUID id, OfferUpdateRequest request) {

        Offer offer = offerRepository.findById(id).orElse(null);

        if(offer == null){
            throw new NoSuchElementException("Offer not found !");
        }

        if(request.name() != null){
            offer.setName(request.name());
        }

        if(request.description() != null){
            offer.setDescription(request.description());
        }

        if (request.duration() != 0L){
            offer.setDuration(request.duration());
        }

        offerRepository.save(offer);

        return offer;
    }

    @Override
    public String deleteOffer(UUID id) {

        Offer offer = offerRepository.findById(id).orElse(null);

        if(offer == null){
            throw new NoSuchElementException("Offer not found !");
        }

        offerRepository.delete(offer);

        return "Offer deleted successfully !";
    }

    @Override
    public Offer getOfferById(UUID id) {

        Offer offer = offerRepository.findById(id).orElse(null);

        if(offer == null){
            throw new NoSuchElementException("Offer not found !");
        }

        return offer;
    }

    @Override
    public Set<Offer> getOfferByCategory(UUID categoryId) {

        Category category = categoryRepository.findById(categoryId).orElse(null);

        if(category == null){
            throw new NoSuchElementException("Category not found !");
        }

        return category.getOffers();
    }

    @Override
    public Set<Offer> getAllOffers() {

        List<Offer> offers = offerRepository.findAll();

        return new HashSet<>(offers);
    }

    @Override
    public String setImage(String imageUrl) {
        return "";
    }

    @Override
    public Offer getOfferByName(String name){

        return offerRepository.findByName(name).orElse(null);

    }

    @Override
    public Set<Offer> getOffersByNames(Set<String> names) {

        return names.stream().map(this::getOfferByName).collect(Collectors.toSet());
    }
}

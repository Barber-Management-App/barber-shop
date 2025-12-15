package org.springframework.shopcatalogservice.repository;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.shopcatalogservice.models.entities.app.Offer;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository

public interface OfferRepository extends JpaRepository<Offer, UUID> {

    Optional<Offer> findByName(String name);
}

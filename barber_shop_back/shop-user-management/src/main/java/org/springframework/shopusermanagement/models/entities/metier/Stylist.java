package org.springframework.shopusermanagement.models.entities.metier;

import jakarta.persistence.*;

import lombok.*;

import lombok.experimental.SuperBuilder;
import org.springframework.shopusermanagement.models.entities.app.Offer;

import java.util.Set;

@SuperBuilder
@Entity
@Table(name = "stylist")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor


public class Stylist extends User {

    @ManyToMany(cascade = CascadeType.DETACH)
    private Set<Offer> specialities;
}

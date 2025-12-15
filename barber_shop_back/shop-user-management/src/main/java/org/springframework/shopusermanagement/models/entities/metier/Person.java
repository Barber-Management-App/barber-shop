package org.springframework.shopusermanagement.models.entities.metier;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;

import lombok.Getter;

import lombok.Setter;
import org.springframework.shopusermanagement.models.enumerations.Gender;


@Entity
@Table(name = "person")

@Getter
@Setter


public class Person extends User{

    @Enumerated(EnumType.STRING)
    private Gender gender;

}

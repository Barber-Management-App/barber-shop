package org.springframework.shopusermanagement.models.entities.metier;


import jakarta.persistence.Entity;
import jakarta.persistence.Table;

import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "customer")

@Getter
@Setter


public class Customer extends Person {
}

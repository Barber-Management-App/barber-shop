package org.springframework.shopauthentificationservice.models.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.shopauthentificationservice.models.enumerations.Gender;


@Entity
@Table(name = "person")

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class Person extends User{

    @Enumerated(EnumType.STRING)
    private Gender gender;

}

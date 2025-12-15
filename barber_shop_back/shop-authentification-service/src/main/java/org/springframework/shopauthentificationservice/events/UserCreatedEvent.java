package org.springframework.shopauthentificationservice.events;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.Column;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Builder;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.springframework.shopauthentificationservice.models.entity.User;
import org.springframework.shopauthentificationservice.models.enumerations.UserRole;

import java.time.LocalDateTime;

@Builder

public class UserCreatedEvent {

    @JsonProperty(access = JsonProperty.Access.READ_WRITE, namespace = "firstName")
    private String firstName;


    @JsonProperty(access = JsonProperty.Access.READ_WRITE, namespace = "lastName")
    private String lastName;


    @JsonProperty(access = JsonProperty.Access.READ_WRITE, namespace = "email")
    private String email;

    @JsonProperty(access = JsonProperty.Access.READ_WRITE, namespace = "password")
    private String password;


    @JsonProperty(access = JsonProperty.Access.READ_WRITE, namespace = "password")
    private String phoneNumber;


    @JsonProperty(access = JsonProperty.Access.READ_WRITE, namespace = "role")
    private UserRole role;


    @JsonProperty(access = JsonProperty.Access.READ_WRITE, namespace = "createdAt")
    private LocalDateTime createdAt;

    @JsonProperty(access = JsonProperty.Access.READ_WRITE, namespace = "updatedAt")
    private LocalDateTime updatedAt;

}

package org.springframework.shopauthentificationservice.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.shopauthentificationservice.events.UserCreatedEvent;
import org.springframework.shopauthentificationservice.models.dtos.requests.LoginRequest;
import org.springframework.shopauthentificationservice.models.dtos.requests.RegisterRequest;
import org.springframework.shopauthentificationservice.models.dtos.responses.AuthenticationResponse;
import org.springframework.shopauthentificationservice.models.entity.User;
import org.springframework.shopauthentificationservice.services.interfaces.AuthenticationService;
import org.springframework.shopauthentificationservice.services.interfaces.UserCreatedEventPublisher;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping(path = "api/v1/authentication")

@RequiredArgsConstructor

public class AuthenticationController {

    private final AuthenticationService authenticationService;
    private final UserCreatedEventPublisher userCreatedEventPublisher;

    @PostMapping("/signUp")
    public ResponseEntity<AuthenticationResponse> signUp(@RequestBody RegisterRequest registerRequest) {

        AuthenticationResponse response = authenticationService.registerUser(registerRequest);

        User u = authenticationService.getUserByEmail(response.getEmail());

         userCreatedEventPublisher.publish(
                UserCreatedEvent.builder()
                        .firstName(u.getFirstName())
                        .lastName(u.getLastName())
                        .email(response.getEmail())
                        .password(u.getPassword())
                        .role(u.getRole())
                        .createdAt(u.getCreatedAt())
                        .phoneNumber(u.getPhoneNumber())
                        .updatedAt(u.getUpdatedAt())
                        .build()
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);

    }

    @PostMapping("/logIn")
    public ResponseEntity<AuthenticationResponse> login(@RequestBody LoginRequest loginRequest) {

        AuthenticationResponse response = authenticationService.login(loginRequest);

        return ResponseEntity.status(HttpStatus.OK)
                .body(response);
    }

}

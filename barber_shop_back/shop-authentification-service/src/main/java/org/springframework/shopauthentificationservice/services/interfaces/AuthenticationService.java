package org.springframework.shopauthentificationservice.services.interfaces;

import org.springframework.shopauthentificationservice.models.dtos.requests.LoginRequest;
import org.springframework.shopauthentificationservice.models.dtos.requests.RegisterRequest;
import org.springframework.shopauthentificationservice.models.dtos.responses.AuthenticationResponse;
import org.springframework.shopauthentificationservice.models.entity.User;

public interface AuthenticationService {

    AuthenticationResponse registerUser (RegisterRequest request);

    AuthenticationResponse login(LoginRequest request);

    User getUserByEmail (String email);
}

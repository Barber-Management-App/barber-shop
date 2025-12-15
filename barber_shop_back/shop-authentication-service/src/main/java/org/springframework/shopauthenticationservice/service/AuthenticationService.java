package org.springframework.shopauthenticationservice.service;

import org.springframework.shopauthenticationservice.model.dto.requests.LoginRequest;
import org.springframework.shopauthenticationservice.model.dto.requests.UserRequest;

public interface AuthenticationService {

    AuthResponse signUp(UserRequest request);


    AuthResponse logIn(LoginRequest request);


}

package org.springframework.shopauthentificationservice.services.implementations;

import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.shopauthentificationservice.models.dtos.requests.LoginRequest;
import org.springframework.shopauthentificationservice.models.dtos.requests.RegisterRequest;
import org.springframework.shopauthentificationservice.models.dtos.responses.AuthenticationResponse;
import org.springframework.shopauthentificationservice.models.entity.User;
import org.springframework.shopauthentificationservice.models.enumerations.UserRole;
import org.springframework.shopauthentificationservice.repository.UserRepository;
import org.springframework.shopauthentificationservice.services.interfaces.AuthenticationService;
import org.springframework.shopauthentificationservice.services.interfaces.JwtService;
import org.springframework.stereotype.Service;

import static org.springframework.shopauthentificationservice.utilities.Utilities.verifyRegisterRequest;


@Service

@RequiredArgsConstructor


public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authManager;

    @Override
    public AuthenticationResponse registerUser(RegisterRequest request) {

        if(!verifyRegisterRequest(request)){
            throw new IllegalArgumentException("Missing required fields");
        }

        validateUniqueConstraints(request);

        User user = User.builder()
                .firstName(request.firstName())
                .lastName(request.lastName())
                .email(request.email())
                .password(passwordEncoder.encode(request.password()))
                .phoneNumber(request.phoneNumber())
                .role(UserRole.CUSTOMER)
                .build();

        var savedUser = userRepository.saveAndFlush(user);

        String jwtToken = jwtService.generateToken(savedUser.getEmail());

        return AuthenticationResponse.builder()
                .token(jwtToken)
                .email(savedUser.getEmail())
                .role(savedUser.getRole().name())
                .build();
    }

    @Override
    public AuthenticationResponse login(LoginRequest request) {

        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.email(),
                        request.password()
                )
        );
        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String jwtToken = jwtService.generateToken(user.getEmail());

        return AuthenticationResponse.builder()
                .token(jwtToken)
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }

    @Override
    public User getUserByEmail(String email) {

        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    private void validateUniqueConstraints(RegisterRequest request) {

        if(userRepository.findByEmail(request.email()).isPresent()) {
            throw new IllegalArgumentException("Email already exists");
        }

        if (userRepository.findByPhoneNumber(request.phoneNumber()).isPresent()) {
            throw new IllegalArgumentException("Phone number already exists");
        }

    }

}

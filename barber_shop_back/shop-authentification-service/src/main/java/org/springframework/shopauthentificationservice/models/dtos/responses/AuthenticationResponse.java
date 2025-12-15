package org.springframework.shopauthentificationservice.models.dtos.responses;

import lombok.*;

@Builder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class AuthenticationResponse {
    String token;
    String email;
    String role;
}

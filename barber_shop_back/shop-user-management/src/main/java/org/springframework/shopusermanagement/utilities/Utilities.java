package org.springframework.shopusermanagement.utilities;

import org.springframework.shopusermanagement.models.dtos.requests.StylistRequest;

public class Utilities {

    public static boolean verifyStylistRequest(StylistRequest stylistRequest){

        return stylistRequest.firstName() != null
                && stylistRequest.lastName() != null
                && stylistRequest.email() != null
                && stylistRequest.phoneNumber() != null
                && stylistRequest.password() != null
                && !stylistRequest.specialitiesNames().isEmpty();
    }
}

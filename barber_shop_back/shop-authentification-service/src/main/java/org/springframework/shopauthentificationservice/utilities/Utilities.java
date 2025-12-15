package org.springframework.shopauthentificationservice.utilities;

import org.springframework.shopauthentificationservice.models.dtos.requests.LoginRequest;
import org.springframework.shopauthentificationservice.models.dtos.requests.RegisterRequest;

public class Utilities {

    public static boolean verifyRegisterRequest(RegisterRequest request){

        return request.firstName()!=null
                &&request.lastName()!=null
                &&request.email()!=null
                &&request.password()!=null
                &&request.phoneNumber()!=null
                &&request.gender()!=null;
    }

    public static boolean verifyLoginRequest(LoginRequest request){

        return request.email()!=null
                &&request.password()!=null;
    }

}


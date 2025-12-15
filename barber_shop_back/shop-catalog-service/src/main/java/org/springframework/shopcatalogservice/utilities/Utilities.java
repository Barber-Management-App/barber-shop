package org.springframework.shopcatalogservice.utilities;

import org.springframework.shopcatalogservice.models.dtos.requests.CategoryRequest;
import org.springframework.shopcatalogservice.models.dtos.requests.OfferRequest;

public class Utilities {

    public static boolean verifyCategoryRequest(CategoryRequest request){
        return request.name() != null
                && request.description() != null;

    }

    public static boolean verifyOfferRequest(OfferRequest request){
        return request.name() != null
                && request.description() != null
                && request.categoryName() != null
                && request.duration() != 0L;
    }
}

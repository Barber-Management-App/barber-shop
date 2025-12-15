package org.springframework.shopusermanagement.controller;


import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.shopusermanagement.models.dtos.requests.StylistRequest;
import org.springframework.shopusermanagement.models.entities.metier.Stylist;
import org.springframework.shopusermanagement.models.entities.metier.User;
import org.springframework.shopusermanagement.services.interfaces.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.Set;

@RestController
@RequestMapping(path = "api/v1/user")

@RequiredArgsConstructor

public class UserController {

    private final UserService userService;

    @PostMapping("/addStylist")
    public ResponseEntity<Stylist> addStylist(@RequestBody StylistRequest stylistRequest, @RequestHeader("Authorization")  String authHeader) {

        Stylist stylist = userService.addStylist(stylistRequest, authHeader.replace("Bearer ", ""));

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(stylist);

    }

    @GetMapping("get/all")
    public ResponseEntity<Set<User>> getAll() {
        return ResponseEntity.ok(userService.getAllStylists());
    }
}

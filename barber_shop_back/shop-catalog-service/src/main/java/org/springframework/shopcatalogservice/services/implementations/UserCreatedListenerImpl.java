package org.springframework.shopcatalogservice.services.implementations;

import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.shopcatalogservice.configurations.RabbitMqConfig;
import org.springframework.shopcatalogservice.events.UserCreatedEvent;
import org.springframework.shopcatalogservice.models.entities.metier.User;
import org.springframework.shopcatalogservice.repository.UserRepository;
import org.springframework.shopcatalogservice.services.interfaces.UserCreatedListener;
import org.springframework.stereotype.Service;

@Service

@RequiredArgsConstructor

public class UserCreatedListenerImpl implements UserCreatedListener {

    private final UserRepository userRepository;

    @RabbitListener(queues = RabbitMqConfig.QUEUE)
    @Override
    public void handle(UserCreatedEvent event) {

        System.out.println("💰 Payment processing started");
        System.out.println("event: " + event);

        userRepository.saveAndFlush(
                User.builder()
                        .firstName(event.getFirstName())
                        .lastName(event.getLastName())
                        .email(event.getEmail())
                        .password(event.getPassword())
                        .phoneNumber(event.getPhoneNumber())
                        .role(event.getRole())
                        .createdAt(event.getCreatedAt())
                        .updatedAt(event.getUpdatedAt())
                        .build()
        );
        // simulate payment
    }


}

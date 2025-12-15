package org.springframework.shopauthentificationservice.services.implementations;

import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.shopauthentificationservice.configurations.RabbitMqConfig;
import org.springframework.shopauthentificationservice.events.UserCreatedEvent;
import org.springframework.shopauthentificationservice.services.interfaces.UserCreatedEventPublisher;
import org.springframework.stereotype.Service;

@Service

@RequiredArgsConstructor

public class UserCreatedEventPublisherImpl implements UserCreatedEventPublisher {

    private final RabbitTemplate rabbitTemplate;

    @Override
    public void publish(UserCreatedEvent event) {

        rabbitTemplate.convertAndSend(
                RabbitMqConfig.EXCHANGE, RabbitMqConfig.ROUTING_KEY, event
        );
    }
}

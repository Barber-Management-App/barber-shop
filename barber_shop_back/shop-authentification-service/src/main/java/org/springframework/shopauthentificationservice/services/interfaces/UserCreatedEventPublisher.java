package org.springframework.shopauthentificationservice.services.interfaces;


import org.springframework.shopauthentificationservice.events.UserCreatedEvent;

public interface UserCreatedEventPublisher {

    void publish(UserCreatedEvent event);
}

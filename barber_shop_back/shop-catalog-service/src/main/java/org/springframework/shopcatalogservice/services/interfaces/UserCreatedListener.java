package org.springframework.shopcatalogservice.services.interfaces;

import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.shopcatalogservice.configurations.RabbitMqConfig;
import org.springframework.shopcatalogservice.events.UserCreatedEvent;

public interface UserCreatedListener {

    @RabbitListener(queues = RabbitMqConfig.QUEUE)
    void handle(UserCreatedEvent event);
}

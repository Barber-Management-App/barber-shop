package org.springframework.shopregistryservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@EnableEurekaServer

@SpringBootApplication
public class ShopRegistryServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShopRegistryServiceApplication.class, args);
    }

}

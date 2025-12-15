package org.springframework.shopusermanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@EnableDiscoveryClient

@SpringBootApplication
public class ShopUserManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShopUserManagementApplication.class, args);
    }

}

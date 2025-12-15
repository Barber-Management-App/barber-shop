package org.springframework.shopproxyservicce;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@EnableDiscoveryClient


@SpringBootApplication
public class ShopProxyServicceApplication {

    public static void main(String[] args) {
        SpringApplication.run(ShopProxyServicceApplication.class, args);
    }

}

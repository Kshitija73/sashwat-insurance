package com.sashwat.insurance;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class SashwatInsuranceApplication {

    public static void main(String[] args) {
        SpringApplication.run(SashwatInsuranceApplication.class, args);
    }
}

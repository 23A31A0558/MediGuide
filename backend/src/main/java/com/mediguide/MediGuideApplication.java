package com.mediguide;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MediGuideApplication {
    public static void main(String[] args) throws Exception {
        if ("true".equalsIgnoreCase(System.getenv("INIT_DATABASE"))) CloudDatabase.initialize();
        SpringApplication.run(MediGuideApplication.class, args);
    }
}

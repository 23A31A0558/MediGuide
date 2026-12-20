package com.mediguide.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "navigation_routes")
public class NavigationRoute {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    public Long id;

    @NotBlank @Size(max = 100)
    public String startingLocation;

    @NotBlank @Size(max = 100)
    public String destination;

    @NotBlank @Size(max = 1500)
    public String directions;
}

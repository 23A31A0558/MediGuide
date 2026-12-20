package com.mediguide.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "departments")
public class Department {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    public Long id;

    @NotBlank @Size(max = 100)
    public String name;

    @NotBlank @Size(max = 500)
    public String description;

    @NotBlank @Size(max = 20)
    public String floorNumber;

    @NotBlank @Size(max = 20)
    public String roomNumber;
}

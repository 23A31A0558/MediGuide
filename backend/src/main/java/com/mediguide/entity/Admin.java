package com.mediguide.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "admins")
public class Admin {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    public Long id;

    @NotBlank @Size(max = 80)
    public String username;

    @com.fasterxml.jackson.annotation.JsonIgnore
    @NotBlank @Size(max = 255)
    public String passwordHash;
}

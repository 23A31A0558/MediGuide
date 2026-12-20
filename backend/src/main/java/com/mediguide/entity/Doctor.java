package com.mediguide.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "doctors")
public class Doctor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    public Long id;

    @NotBlank @Size(max = 100)
    public String name;

    @NotBlank @Size(max = 100)
    public String specialization;

    @NotNull @Positive
    public Long departmentId;

    @NotBlank @Size(max = 20)
    public String roomNumber;

    @NotBlank @Size(max = 150)
    public String availability;
}

package com.mediguide.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "feedback")
public class Feedback {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    public Long id;

    @NotBlank @Size(max = 80)
    public String visitorName;

    @Min(1) @Max(5)
    public int rating;

    @NotBlank @Size(max = 1000)
    public String message;

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    public java.time.Instant createdAt = java.time.Instant.now();
}

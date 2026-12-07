package com.example.jobportal.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.DecimalMin;
import jakarta.persistence.PrePersist;
import jakarta.validation.constraints.FutureOrPresent;


import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity

public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message="Job title is required")
    @Size(max=100,message="Job title cannot exceed 100 characters")
    private String title;

    @NotBlank(message="Company name is required")
    @Size(max=100,message="Company name cannot exceed 100 characters")
    private String companyName;

    @NotBlank(message="Location is required")
    private String location;

    @NotBlank(message="Job description is required")
    @Size(max=1000,message="Description cannot exceed 1000 characters")
    private String description;

    @NotBlank(message="Job type is required")
    private String jobType;

    @NotNull(message="Salary is required")
    @DecimalMin(value ="0.0", message = "Salary cannot be negative")
    private BigDecimal salary;

    @NotBlank(message="Experience is required")
    private String experienceRequired;

    @NotNull(message="Application deadline is required")
    @FutureOrPresent(message ="Application deadline cannot be in the past")
    private LocalDate applicationDeadline;

    private LocalDateTime createdAt;


    @PrePersist
    public void setCreatedAtBeforeInsert() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }
    // default constructor
    public Job() {

    }
    // parameterised constructor
    public Job(String title, String companyName, String location, String description, String jobType, BigDecimal salary, String experienceRequired, LocalDate applicationDeadline, LocalDateTime createdAt) {
        this.title = title;
        this.companyName = companyName;
        this.location = location;
        this.description = description;
        this.jobType = jobType;
        this.salary = salary;
        this.experienceRequired = experienceRequired;
        this.applicationDeadline = applicationDeadline;
        this.createdAt = createdAt;
    }

    // getter method
    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getCompanyName() {
        return companyName;
    }

    public String getLocation() {
        return location;
    }

    public String getDescription() {
        return description;
    }

    public String getJobType() {
        return jobType;
    }

    public BigDecimal getSalary() {
        return salary;
    }

    public String getExperienceRequired() {
        return experienceRequired;
    }

    public LocalDate getApplicationDeadline() {
        return applicationDeadline;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // setter method
    public void setId(Long id) {
        this.id = id;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setJobType(String jobType) {
        this.jobType = jobType;
    }

    public void setSalary(BigDecimal salary) {
        this.salary = salary;
    }

    public void setExperienceRequired(String experienceRequired) {
        this.experienceRequired = experienceRequired;
    }

    public void setApplicationDeadline(LocalDate applicationDeadline) {
        this.applicationDeadline = applicationDeadline;
    }


    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}

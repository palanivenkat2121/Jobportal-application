package com.example.jobportal.dto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
public class UpdateProfileRequest {


    @NotBlank (message="Full name is required")
    @Size(min=3 , max=100, message = "Full name must be between 3 and 100 characters")
    private String fullName;

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }
}
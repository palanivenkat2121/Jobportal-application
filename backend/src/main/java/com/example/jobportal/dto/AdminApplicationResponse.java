package com.example.jobportal.dto;
import java.time.LocalDateTime;
public class AdminApplicationResponse {
    private Long id;
    private String fullName;
    private String email;
    private String jobTitle;
    private String companyName;
    private String status;
    private LocalDateTime appliedAt;

    public AdminApplicationResponse(Long id, String fullName, String email, String jobTitle, String companyName, String status, LocalDateTime appliedAt) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.status = status;
        this.appliedAt = appliedAt;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public String getCompanyName() {
        return companyName;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }
}

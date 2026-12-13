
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
    private boolean hasResume;

    public AdminApplicationResponse(
            Long id,
            String fullName,
            String email,
            String jobTitle,
            String companyName,
            String status,
            LocalDateTime appliedAt,
            boolean hasResume) {

        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.status = status;
        this.appliedAt = appliedAt;
        this.hasResume = hasResume;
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

    public boolean isHasResume() {
        return hasResume;
    }
}

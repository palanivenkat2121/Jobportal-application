package com.example.jobportal.dto;

import java.time.LocalDateTime;

public class ApplicationResponse {
    private Long id;
    private String jobTitle;
    private LocalDateTime appliedAt;

    public ApplicationResponse(Long id, String jobTitle, LocalDateTime appliedAt) {
        this.id = id;
        this.jobTitle = jobTitle;
        this.appliedAt = appliedAt;
    }

    public Long getId() {
        return id;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
    }
}

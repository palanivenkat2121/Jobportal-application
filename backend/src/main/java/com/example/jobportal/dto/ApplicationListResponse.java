package com.example.jobportal.dto;
import java.time.LocalDateTime;
public class ApplicationListResponse {
    private Long id;
    private String jobTitle;
    private String companyName;
    private String status;
    private LocalDateTime appliedAt;

    public ApplicationListResponse(Long id, String jobTitle, String companyName, String status, LocalDateTime appliedAt) {
        this.id = id;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.status = status;
        this.appliedAt = appliedAt;
    }

    public Long getId() {
        return id;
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

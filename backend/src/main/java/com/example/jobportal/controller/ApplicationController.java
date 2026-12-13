package com.example.jobportal.controller;
import org.springframework.http.ResponseEntity;
import org.springframework.http.MediaType;
import org.springframework.http.HttpHeaders;
import java.nio.file.Files;
import java.nio.file.Path;
import java.io.IOException;
import com.example.jobportal.dto.ApplicationResponse;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;
import com.example.jobportal.service.ApplicationService;
import org.springframework.web.bind.annotation.GetMapping;
import com.example.jobportal.dto.ApplicationListResponse;
import java.util.List;

import com.example.jobportal.dto.AdminApplicationResponse;
import com.example.jobportal.dto.UpdateApplicationStatusRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
@RestController
@RequestMapping("/api/application")
public class ApplicationController {
    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }
    @PostMapping("/{jobId}")
    public ApplicationResponse applyforJob(@PathVariable Long jobId){
        return applicationService.applyForJob(jobId);
    }

    @GetMapping("/my-applications")
    public List<ApplicationListResponse> getMyApplications() {
        return applicationService.getMyApplications();
    }

    @GetMapping("/all")
    public List<AdminApplicationResponse> getAllApplications() {
        return applicationService.getAllApplications();
    }

    @PutMapping("/{applicationId}/status")
    public void updateApplicationStatus(
            @PathVariable Long applicationId,
            @Valid @RequestBody UpdateApplicationStatusRequest request) {

        applicationService.updateApplicationStatus(applicationId, request);
    }

    @GetMapping("/{applicationId}/resume")
    public ResponseEntity<byte[]> getApplicantResume(
            @PathVariable Long applicationId) throws IOException {

        Path resumePath =
                applicationService.getApplicantResume(applicationId);

        byte[] resume = Files.readAllBytes(resumePath);

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"resume.pdf\""
                )
                .body(resume);
    }

}

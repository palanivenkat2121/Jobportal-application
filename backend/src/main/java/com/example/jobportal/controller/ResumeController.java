
package com.example.jobportal.controller;

import com.example.jobportal.model.User;
import com.example.jobportal.repository.UserRepository;
import com.example.jobportal.service.ResumeService;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

@RestController
@RequestMapping("/api/profile/resume")
public class ResumeController {

    private final ResumeService resumeService;
    private final UserRepository userRepository;

    public ResumeController(
            ResumeService resumeService,
            UserRepository userRepository) {
        this.resumeService = resumeService;
        this.userRepository = userRepository;
    }

    // Upload or replace resume
    @PostMapping
    public ResponseEntity<String> uploadResume(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        String newResumePath = resumeService.uploadResume(
                file, user.getResumePath());

        user.setResumePath(newResumePath);
        userRepository.save(user);

        return ResponseEntity.ok("Resume uploaded successfully.");
    }

    // View or download resume
    @GetMapping
    public ResponseEntity<byte[]> getResume(
            Authentication authentication) throws IOException {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        Path path = resumeService.getResume(user.getResumePath());

        byte[] resume = Files.readAllBytes(path);

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"resume.pdf\"")
                .body(resume);
    }

    // Delete resume
    @DeleteMapping
    public ResponseEntity<String> deleteResume(
            Authentication authentication) throws IOException {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        resumeService.deleteResume(user.getResumePath());

        user.setResumePath(null);
        userRepository.save(user);

        return ResponseEntity.ok("Resume deleted successfully.");
    }
}

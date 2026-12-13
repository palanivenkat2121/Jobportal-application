
package com.example.jobportal.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class ResumeService {

    private final Path uploadDirectory =
            Paths.get("uploads", "resumes").toAbsolutePath().normalize();

    public String uploadResume(MultipartFile file, String oldResumePath)
            throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select a resume.");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new IllegalArgumentException(
                    "Resume size must not exceed 5 MB.");
        }

        String contentType = file.getContentType();

        if (contentType == null ||
                !contentType.equalsIgnoreCase("application/pdf")) {
            throw new IllegalArgumentException(
                    "Only PDF resumes are allowed.");
        }

        Files.createDirectories(uploadDirectory);

        String fileName = UUID.randomUUID() + ".pdf";

        Path destination = uploadDirectory.resolve(fileName).normalize();

        if (!destination.startsWith(uploadDirectory)) {
            throw new IllegalArgumentException("Invalid file path.");
        }

        Files.copy(file.getInputStream(), destination,
                StandardCopyOption.REPLACE_EXISTING);

        // Delete the previous resume after the new one is saved.
        if (oldResumePath != null && !oldResumePath.isBlank()) {
            deleteResume(oldResumePath);
        }

        return destination.toString();
    }

    public Path getResume(String resumePath) {

        if (resumePath == null || resumePath.isBlank()) {
            throw new IllegalArgumentException("Resume not found.");
        }

        Path path = Paths.get(resumePath).toAbsolutePath().normalize();

        if (!path.startsWith(uploadDirectory) ||
                !Files.isRegularFile(path)) {
            throw new IllegalArgumentException("Resume not found.");
        }

        return path;
    }

    public void deleteResume(String resumePath) throws IOException {

        if (resumePath == null || resumePath.isBlank()) {
            return;
        }

        Path path = getResume(resumePath);

        Files.deleteIfExists(path);
    }
}

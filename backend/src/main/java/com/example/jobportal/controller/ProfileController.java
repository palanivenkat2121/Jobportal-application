package com.example.jobportal.controller;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import com.example.jobportal.dto.UserResponse;
import com.example.jobportal.dto.UpdateProfileRequest;
import com.example.jobportal.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {
    private final UserService userService;

    public ProfileController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public UserResponse getMyProfile(Authentication authentication) {
        String email = authentication.getName();
        return userService.getUserProfile(email);
    }

    @PutMapping("/me")
    public UserResponse updateMyProfile(
            Authentication authentication,
           @Valid @RequestBody UpdateProfileRequest request) {

        String email = authentication.getName();

        return userService.updateUserProfile(email, request);
    }
}

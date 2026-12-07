package com.example.jobportal.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import com.example.jobportal.model.User;
import com.example.jobportal.repository.UserRepository;
import org.springframework.stereotype.Service;
import com.example.jobportal.dto.UserResponse;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import com.example.jobportal.dto.LoginRequest;
import com.example.jobportal.dto.LoginResponse;
import com.example.jobportal.dto.UpdateProfileRequest;


@Service
public class UserService {
     private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }


    public UserResponse registerUser(User user){
         if(userRepository.findByEmail(user.getEmail()).isPresent()){
             throw new ResponseStatusException(
                     HttpStatus.CONFLICT,
                     "Email already exists"
             );
         }
    user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole("USER");
    User savedUser = userRepository.save(user);



return new UserResponse(
            savedUser.getId(),
        savedUser.getFullName(),
                savedUser.getEmail()
                );
}

    public LoginResponse loginUser(LoginRequest request){
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));
        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }
        String token = jwtService.generateToken(user.getEmail());


        return new LoginResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                token,
                "Bearer"
        );
    }
    public UserResponse getUserProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));

        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail()
        );
    }
    public UserResponse updateUserProfile(String email, UpdateProfileRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));

        user.setFullName(request.getFullName());

        User updatedUser = userRepository.save(user);

        return new UserResponse(
                updatedUser.getId(),
                updatedUser.getFullName(),
                updatedUser.getEmail()
        );
    }
}

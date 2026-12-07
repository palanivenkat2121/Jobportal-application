package com.example.jobportal.service;
import com.example.jobportal.model.Job;
import com.example.jobportal.model.Application;
import com.example.jobportal.repository.ApplicationRepository;
import com.example.jobportal.repository.Jobrepo;
import com.example.jobportal.repository.UserRepository;
import org.springframework.stereotype.Service;
import com.example.jobportal.model.User;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.example.jobportal.exception.ResourceNotFoundException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import com.example.jobportal.dto.ApplicationResponse;
import org.springframework.transaction.annotation.Transactional;
import com.example.jobportal.dto.ApplicationListResponse;
import java.util.List;
import java.util.Locale;
import com.example.jobportal.dto.UpdateApplicationStatusRequest;
import com.example.jobportal.dto.AdminApplicationResponse;
import java.time.LocalDate;

@Service
public class ApplicationService {
    private final ApplicationRepository applicationRepository;
    private final Jobrepo jobrepo;
    private final UserRepository userRepository;

    public ApplicationService(ApplicationRepository applicationRepository, Jobrepo jobrepo, UserRepository userRepository) {
        this.applicationRepository = applicationRepository;
        this.jobrepo = jobrepo;
        this.userRepository = userRepository;
    }
    @Transactional
    public ApplicationResponse applyForJob(Long jobId){

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
        Job job = jobrepo.findById(jobId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Job not found"));
        if (applicationRepository.existsByUserIdAndJobId(user.getId(), job.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You have already applied for this job"
            );
        }
        if (LocalDate.now().isAfter(job.getApplicationDeadline())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Application deadline has passed"
            );
        }
    Application application = new Application();
application.setUser(user);
application.setJob(job);

    Application savedApplication = applicationRepository.save(application);

return new ApplicationResponse(
            savedApplication.getId(),
        savedApplication.getJob().getTitle(),
        savedApplication.getAppliedAt()
                );
    }
    public List<ApplicationListResponse> getMyApplications() {
        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
        List<Application> applications =
                applicationRepository.findByUserId(user.getId());
        return applications.stream()
                .map(application -> new ApplicationListResponse(
                        application.getId(),
                        application.getJob().getTitle(),
                        application.getJob().getCompanyName(),
                        application.getStatus(),
                        application.getAppliedAt()
                ))
                .toList();
    }
    @Transactional
    public void updateApplicationStatus(
            Long applicationId,
            UpdateApplicationStatusRequest request) {

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Application not found"));
        String status = request.getStatus().toUpperCase(Locale.ROOT);

        if (!List.of("PENDING", "REVIEWED", "SHORTLISTED", "REJECTED", "ACCEPTED")
                .contains(status)) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid application status"
            );
        }

        application.setStatus(status);

        applicationRepository.save(application);
    }

    @Transactional(readOnly = true)
    public List<AdminApplicationResponse> getAllApplications() {

        List<Application> applications = applicationRepository.findAll();

        return applications.stream()
                .map(application -> new AdminApplicationResponse(
                        application.getId(),
                        application.getUser().getFullName(),
                        application.getUser().getEmail(),
                        application.getJob().getTitle(),
                        application.getJob().getCompanyName(),
                        application.getStatus(),
                        application.getAppliedAt()
                ))
                .toList();
    }
}

package com.example.jobportal.service;

import com.example.jobportal.exception.ResourceNotFoundException;
import com.example.jobportal.model.Job;
import java.math.BigDecimal;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.example.jobportal.repository.Jobrepo;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

@Service
public class JobService {
    private final Jobrepo rep;
    public JobService(Jobrepo rep) {
        this.rep = rep;
    }
    public List<Job> getAllJobs(){
        return rep.findAll();
    }
    public Job findById(Long id) {
        return rep.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Job not found with ID: " + id
                        )
                );
    }

    public Job createJob(Job job){
        return rep.save(job);
    }
    public Job updateJob(Long id, Job updatedJob) {
        Job existingJob = findById(id);
        existingJob.setTitle(updatedJob.getTitle());
        existingJob.setCompanyName(updatedJob.getCompanyName());
        existingJob.setLocation(updatedJob.getLocation());
        existingJob.setDescription(updatedJob.getDescription());
        existingJob.setJobType(updatedJob.getJobType());
        existingJob.setSalary(updatedJob.getSalary());
        existingJob.setExperienceRequired(updatedJob.getExperienceRequired());
        existingJob.setApplicationDeadline(updatedJob.getApplicationDeadline());
        return rep.save(existingJob);
    }

    public void deleteJob(Long id) {
        Job existingJob = findById(id);
        rep.delete(existingJob);
    }
    public List<Job> searchJobs(String keyword) {
        return rep.findByTitleContainingIgnoreCaseOrCompanyNameContainingIgnoreCaseOrLocationContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrJobTypeContainingIgnoreCaseOrExperienceRequiredContainingIgnoreCase(
                keyword,
                keyword,
                keyword,
                keyword,
                keyword,
                keyword
        );
    }


    public List<Job> filterJobs(
            String location,
            String jobType,
            String experienceRequired,
            BigDecimal minSalary,
            BigDecimal maxSalary
    ) {

        // Validate minimum salary
        if (minSalary != null && minSalary.compareTo(BigDecimal.ZERO) < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Minimum salary cannot be negative"
            );
        }

        // Validate maximum salary
        if (maxSalary != null && maxSalary.compareTo(BigDecimal.ZERO) < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Maximum salary cannot be negative"
            );
        }

        // Validate salary range
        if (minSalary != null && maxSalary != null
                && minSalary.compareTo(maxSalary) > 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Minimum salary cannot exceed maximum salary"
            );
        }

        return rep.filterJobs(
                location,
                jobType,
                experienceRequired,
                minSalary,
                maxSalary
        );
    }


    public Page<Job> getAllJobs(Pageable pageable) {
        return rep.findAll(pageable);
    }
}
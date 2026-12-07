package com.example.jobportal.controller;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.*;
import com.example.jobportal.model.Job;
import com.example.jobportal.service.JobService;
import jakarta.validation.Valid;
import java.math.BigDecimal;
import org.springframework.data.domain.Sort;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.List;
@RestController
@RequestMapping("/api/jobs")
public class JobController {
    private  final JobService jobser;

    public JobController (JobService service){
        this.jobser=service;
    }
    // getting all job
    @GetMapping("/getting")
    public List<Job> getAllJobs(){
        return jobser.getAllJobs();
    }
    // getting job by id
    @GetMapping("/getting/{id}")
    public Job getJobById(@PathVariable Long id) {
        return jobser.findById(id);
    }

    @GetMapping("/search")
    public List<Job> searchJobs(@RequestParam String keyword){
        return jobser.searchJobs(keyword);
    }


    @GetMapping("/filter")
    public List<Job> filterJobs(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String jobType,
            @RequestParam(required = false) String experienceRequired,
            @RequestParam(required = false) BigDecimal minSalary,
            @RequestParam(required = false) BigDecimal maxSalary
    ) {
        return jobser.filterJobs(
                location,
                jobType,
                experienceRequired,
                minSalary,
                maxSalary
        );
    }


    @GetMapping("/page")
    public Page<Job> getAllJobs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction
    ) {
        if (page < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Page number cannot be negative"
            );
        }

        if (size <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Page size must be greater than zero"
            );
        }
        List<String> allowedFields = List.of(
                "id",
                "title",
                "companyName",
                "location",
                "jobType",
                "salary",
                "experienceRequired",
                "applicationDeadline",
                "createdAt"
        );

        if (!allowedFields.contains(sortBy)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid sorting field"
            );
        }

        if (!direction.equalsIgnoreCase("asc")
                && !direction.equalsIgnoreCase("desc")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Sorting direction must be asc or desc"
            );
        }

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);

        return jobser.getAllJobs(pageable);
    }

    // creating a job
    @PostMapping("/creating")
    public Job createJob(@Valid @RequestBody Job job){
        return jobser.createJob(job);
    }
    // update a job
    @PutMapping("/updating/{id}")
    public Job updateJob (@PathVariable Long id,@Valid @RequestBody Job job){
        return jobser.updateJob(id,job);
    }
    // delete a job
    @DeleteMapping("/deleting/{id}")
    public String deleteJob(@PathVariable Long id){
        jobser.deleteJob(id);
        return "Job deleted successfully";
    }
}
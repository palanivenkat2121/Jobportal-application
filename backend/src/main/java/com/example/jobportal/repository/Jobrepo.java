package com.example.jobportal.repository;

import com.example.jobportal.model.Job;
import java.util.List;
import java.math.BigDecimal;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface Jobrepo extends JpaRepository<Job,Long> {
    List<Job> findByTitleContainingIgnoreCaseOrCompanyNameContainingIgnoreCaseOrLocationContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrJobTypeContainingIgnoreCaseOrExperienceRequiredContainingIgnoreCase(
            String title,
            String companyName,
            String location,
            String description,
            String jobType,
            String experienceRequired
    );

    @Query("SELECT j FROM Job j WHERE " +
            "(:location IS NULL OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
            "(:jobType IS NULL OR LOWER(j.jobType) = LOWER(:jobType)) AND " +
            "(:experienceRequired IS NULL OR LOWER(j.experienceRequired) = LOWER(:experienceRequired)) AND " +
            "(:minSalary IS NULL OR j.salary >= :minSalary) AND " +
            "(:maxSalary IS NULL OR j.salary <= :maxSalary)")
    List<Job> filterJobs(
            @Param("location") String location,
            @Param("jobType") String jobType,
            @Param("experienceRequired") String experienceRequired,
            @Param("minSalary") BigDecimal minSalary,
            @Param("maxSalary") BigDecimal maxSalary
    );

    Page<Job> findAll(Pageable pageable);
}

package com.example.jobportal.repository;

import com.example.jobportal.model.Application;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository extends JpaRepository<Application,Long> {
    boolean existsByUserIdAndJobId(Long userId, Long jobId);
    List<Application> findByUserId(Long userId);

}

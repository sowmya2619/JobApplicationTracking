package com.jobapplicationtracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobapplicationtracker.entity.JobApplicationTracking;

public interface JobApplicationTrackingRepo extends JpaRepository<JobApplicationTracking, Long>{

	List<JobApplicationTracking> findByCompanyNameAndStatus(String companyName, String status);

}


package com.jobapplicationtracker.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.jobapplicationtracker.entity.JobApplicationTracking;
import com.jobapplicationtracker.repository.JobApplicationTrackingRepo;

@Service
public class JobApplicationTrackingServiceImpl
        implements JobApplicationTrackingServiceInt {

    private final JobApplicationTrackingRepo repository;

    // Constructor injection
    public JobApplicationTrackingServiceImpl(
            JobApplicationTrackingRepo repository) {
        this.repository = repository;
    }

    // Create
    @Override
    public JobApplicationTracking saveApplication(
            JobApplicationTracking application) {

        return repository.save(application);
    }

    // Read all
    @Override
    public List<JobApplicationTracking> getAllApplications() {

        return repository.findAll();
    }

    // Read by ID
    @Override
    public JobApplicationTracking getApplicationById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Application not found with ID: " + id));
    }

    // Read by Company Name and Status
    @Override
    public List<JobApplicationTracking> getApplicationsByCompanyAndStatus(
            String companyName, String status) {

        return repository.findByCompanyNameAndStatus(companyName, status);
    }

    // Update
    @Override
    public JobApplicationTracking updateApplication(
            Long id, JobApplicationTracking application) {

        JobApplicationTracking existing =
                repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Application not found with ID: " + id));

        existing.setCompanyName(application.getCompanyName());
        existing.setJobRole(application.getJobRole());
        existing.setApplicationDate(application.getApplicationDate());
        existing.setStatus(application.getStatus());
        existing.setFollowUpDate(application.getFollowUpDate());
        existing.setJobDescription(application.getJobDescription());
        existing.setNotes(application.getNotes());

        return repository.save(existing);
    }

    // Delete
    @Override
    public void deleteApplication(Long id) {

        if (!repository.existsById(id)) {
            throw new RuntimeException(
                    "Application not found with ID: " + id);
        }

        repository.deleteById(id);
    }
}
